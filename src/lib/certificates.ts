import { createHash } from "crypto";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import type {
  CertificateStatusInfo,
  SanitaryCertificate,
} from "@/types/certificate";

const DEFAULT_DEV_SALT = "doctor-agua-servicios-ig-sas-dev-salt-2026";
const DEFAULT_PUBLIC_SITE_URL = "https://serviciosig.co";

export function normalizeNit(nit: string): string {
  return nit.replace(/[^0-9A-Za-z]/g, "").toUpperCase();
}

export function normalizeConsecutive(consecutive: string): string {
  return consecutive.replace(/[^0-9A-Za-z]/g, "").toUpperCase();
}

/**
 * Calcula un hash determinístico de 4 caracteres alfanuméricos en mayúscula
 * a partir de SHA-256(NIT + consecutivo + fecha + CERTIFICATE_SECRET_SALT).
 */
export function computeCertificateHash(params: {
  nit: string;
  consecutive: string;
  executionDate: string;
  secretSalt?: string;
}): string {
  const salt =
    params.secretSalt ??
    process.env.CERTIFICATE_SECRET_SALT ??
    DEFAULT_DEV_SALT;

  const payload = [
    normalizeNit(params.nit),
    normalizeConsecutive(params.consecutive),
    params.executionDate.trim(),
    salt,
  ].join("|");

  const digestHex = createHash("sha256").update(payload).digest("hex");
  // Tomamos los primeros 64 bits del digest SHA-256 y los representamos en base36 (0-9A-Z)
  const numericSlice = BigInt(`0x${digestHex.slice(0, 16)}`);
  const base36 = numericSlice.toString(36).toUpperCase().padStart(10, "0");

  return base36.slice(0, 4);
}

/**
 * Genera el código único oficial con formato: DA-[AÑO]-[CONSECUTIVO]-[HASH4]
 */
export function generateCertificateCode(params: {
  nit: string;
  consecutive: string;
  executionDate: string;
  secretSalt?: string;
}): { code: string; hash: string; year: string; consecutive: string } {
  const cleanConsecutive = normalizeConsecutive(params.consecutive);
  const yearMatch = params.executionDate.trim().match(/^(\d{4})-/);
  const year = yearMatch ? yearMatch[1] : String(new Date().getUTCFullYear());
  const hash = computeCertificateHash({
    nit: params.nit,
    consecutive: cleanConsecutive,
    executionDate: params.executionDate,
    secretSalt: params.secretSalt,
  });

  return {
    code: `DA-${year}-${cleanConsecutive}-${hash}`,
    hash,
    year,
    consecutive: cleanConsecutive,
  };
}

/**
 * Calcula la fecha obligatoria del próximo lavado sumando exactamente 6 meses calendario.
 */
export function calculateNextWashDate(executionDate: string): string {
  const match = executionDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return executionDate;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const targetMonthIndex = month - 1 + BRAND.validityMonths;
  const targetYear = year + Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;

  // Ajuste seguro para meses más cortos (ej. 31 ago -> 28/29 feb)
  const lastDayOfTargetMonth = new Date(
    Date.UTC(targetYear, targetMonth + 1, 0)
  ).getUTCDate();
  const safeDay = Math.min(day, lastDayOfTargetMonth);

  const result = new Date(Date.UTC(targetYear, targetMonth, safeDay));
  return result.toISOString().slice(0, 10);
}

/**
 * Evalúa dinámicamente la vigencia del certificado frente a la fecha actual.
 * - Vencido: fecha actual > nextWashDate (badge rojo/ámbar)
 * - Mes 5 (por vencer): 5+ meses transcurridos o <= 35 días para vencimiento
 * - Vigente: dentro del rango sanitario óptimo
 */
export function evaluateCertificateStatus(
  executionDate: string,
  nextWashDate: string,
  referenceDate: Date = new Date()
): CertificateStatusInfo {
  const todayUtc = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate()
  );

  const [execY, execM, execD] = executionDate.split("-").map(Number);
  const [expY, expM, expD] = nextWashDate.split("-").map(Number);

  const execUtc = Date.UTC(execY, (execM || 1) - 1, execD || 1);
  const expUtc = Date.UTC(expY, (expM || 1) - 1, expD || 1);

  const msPerDay = 86_400_000;
  const daysRemaining = Math.floor((expUtc - todayUtc) / msPerDay);
  const daysElapsed = Math.max(0, Math.floor((todayUtc - execUtc) / msPerDay));
  const monthsElapsed = Number((daysElapsed / 30.4375).toFixed(1));

  const isExpired = daysRemaining < 0;
  const isMonthFiveAlert = !isExpired && (monthsElapsed >= 5 || daysRemaining <= 35);

  if (isExpired) {
    const overdueDays = Math.abs(daysRemaining);
    return {
      status: "vencido",
      daysRemaining,
      monthsElapsed,
      isExpired: true,
      isMonthFiveAlert: false,
      needsRenewalCta: true,
      publicBadgeLabel: "VENCIDO — REQUIERE LAVADO SEMESTRAL",
      statusDescription: `El periodo reglamentario de 6 meses venció hace ${overdueDays} ${
        overdueDays === 1 ? "día" : "días"
      }. Debe programarse lavado y desinfección sanitaria de inmediato.`,
    };
  }

  if (isMonthFiveAlert) {
    return {
      status: "por_vencer",
      daysRemaining,
      monthsElapsed,
      isExpired: false,
      isMonthFiveAlert: true,
      needsRenewalCta: true,
      publicBadgeLabel: "CERTIFICADO VIGENTE",
      statusDescription: `Certificado vigente dentro de su mes 5 (faltan ${daysRemaining} ${
        daysRemaining === 1 ? "día" : "días"
      } para el lavado semestral obligatorio). Recomendamos agendar la renovación.`,
    };
  }

  return {
    status: "vigente",
    daysRemaining,
    monthsElapsed,
    isExpired: false,
    isMonthFiveAlert: false,
    needsRenewalCta: false,
    publicBadgeLabel: "CERTIFICADO VIGENTE",
    statusDescription: `Cumplimiento sanitario vigente ante la Secretaría de Salud de Bogotá (faltan ${daysRemaining} días para la próxima intervención semestral).`,
  };
}

export function getCertificateValidationUrl(code: string): string {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_PUBLIC_SITE_URL
  ).replace(/\/+$/, "");
  return `${baseUrl}/validar/${encodeURIComponent(code.trim().toUpperCase())}`;
}

export function buildRenewalWhatsAppUrl(cert: SanitaryCertificate): string {
  const message = [
    `Hola ${BRAND.technicalDirector}, solicito agendar la renovación semestral de lavado y desinfección de tanque:`,
    `• Certificado anterior: ${cert.code}`,
    `• Cliente: ${cert.clientName}`,
    `• NIT: ${cert.nit}`,
    `• Dirección: ${cert.address}`,
    `• Tanque: ${cert.tankType} (${cert.tankCapacityM3} m³)`,
    `• Próximo lavado obligatorio: ${formatSpanishDate(cert.nextWashDate)}`,
  ].join("\n");

  return getWhatsAppUrl(message);
}

export function formatSpanishDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatLongSpanishDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("es-CO", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Registros iniciales precargados (incluyendo el caso real de prueba Hotel la Ópera
 * y dos ejemplos adicionales para visualizar alertas de Mes 5 y vencidos en el panel).
 */
export const SEED_CERTIFICATES: SanitaryCertificate[] = [
  {
    id: "seed-da-2026-lm0053-7k9p",
    code: "DA-2026-LM0053-7K9P",
    consecutive: "LM0053",
    clientName: "INVERSIONES LA OPERA SA - Hotel la Ópera",
    nit: "830.050.476-7",
    address: "CL 10 # 5-72 Bogotá D.C.",
    city: "Bogotá D.C.",
    serviceType: "Lavado y desinfección de tanques de agua potable",
    tankType: "Tanque Subterráneo Membrana PVC",
    tankCapacityM3: 45.6,
    residualChlorineMgL: 2.0,
    executionDate: "2026-09-05",
    nextWashDate: "2027-03-05",
    supervisorName: "Ing. Ivan David Gonzalez Silva",
    healthActNumber: BRAND.healthAuthorityAct,
    observations:
      "Lavado mecánico integral de membrana PVC, desinfección controlada con hipoclorito de sodio y verificación de cloro residual dentro de parámetros del Decreto 1575 de 2007 y Resolución 2190 de 1991.",
    pdfUrl: null,
    hashVerification: "7K9P",
    createdAt: "2026-09-05T15:30:00.000Z",
  },
  {
    id: "seed-da-2026-lm0041-4m2x",
    code: "DA-2026-LM0041-4M2X",
    consecutive: "LM0041",
    clientName: "CONJUNTO RESIDENCIAL MIRADOR DEL PARAMO P.H.",
    nit: "900.412.881-3",
    address: "CL 127 # 19A-45 Bogotá D.C.",
    city: "Bogotá D.C.",
    serviceType: "Lavado y desinfección de tanques de agua potable",
    tankType: "2 Tanques Subterráneos Concreto Impermeabilizado",
    tankCapacityM3: 38.0,
    residualChlorineMgL: 1.5,
    executionDate: "2026-07-02",
    nextWashDate: "2027-01-02",
    supervisorName: "Ing. Ivan David Gonzalez Silva",
    healthActNumber: BRAND.healthAuthorityAct,
    observations:
      "Retiro de sedimentos, desinfección semestral y verificación operativa del cuarto de bombas.",
    pdfUrl: null,
    hashVerification: "4M2X",
    createdAt: "2026-07-02T14:00:00.000Z",
  },
  {
    id: "seed-da-2026-lm0019-9r6v",
    code: "DA-2026-LM0019-9R6V",
    consecutive: "LM0019",
    clientName: "CLINICA ODONTOLOGICA ALTIPLANO S.A.S.",
    nit: "901.205.619-1",
    address: "AV CL 26 # 68C-61 Bogotá D.C.",
    city: "Bogotá D.C.",
    serviceType: "Lavado y desinfección de tanques de agua potable",
    tankType: "Tanque Elevado Fibra de Vidrio",
    tankCapacityM3: 12.0,
    residualChlorineMgL: 1.8,
    executionDate: "2026-04-15",
    nextWashDate: "2026-10-15",
    supervisorName: "Ing. Ivan David Gonzalez Silva",
    healthActNumber: BRAND.healthAuthorityAct,
    observations:
      "Lavado y desinfección de tanque elevado; requiere programación de renovación semestral.",
    pdfUrl: null,
    hashVerification: "9R6V",
    createdAt: "2026-04-15T16:15:00.000Z",
  },
];
