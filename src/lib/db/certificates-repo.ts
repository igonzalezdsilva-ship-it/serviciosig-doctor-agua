import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import {
  calculateNextWashDate,
  generateCertificateCode,
  SEED_CERTIFICATES,
} from "@/lib/certificates";
import { BRAND } from "@/lib/constants";
import type {
  CreateCertificateInput,
  SanitaryCertificate,
  UpdateCertificateInput,
} from "@/types/certificate";

const LOCAL_DATA_FILE = path.join(process.cwd(), "data", "certificates.json");

export type StorageBackend = "supabase" | "local-json";

interface SupabaseCertificateRow {
  id: string;
  code: string;
  consecutive: string;
  client_name: string;
  nit: string;
  address: string;
  city: string;
  service_type: string;
  tank_type: string;
  tank_capacity_m3: number | string;
  residual_chlorine_mgl: number | string;
  execution_date: string;
  next_wash_date: string;
  supervisor_name: string;
  health_act_number: string;
  observations: string | null;
  pdf_url: string | null;
  hash_verification: string;
  created_at: string;
}

function getSupabaseConfig(mode: "read" | "write" = "read") {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const publicKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const key = mode === "write" ? serviceKey : serviceKey || publicKey;

  if (!url) return null;
  if (mode === "write" && !serviceKey && publicKey) {
    return { url: url.replace(/\/+$/, ""), key: null, missingServiceKey: true as const };
  }
  if (!key) return null;
  return { url: url.replace(/\/+$/, ""), key, missingServiceKey: false as const };
}

function buildSupabaseHeaders(key: string, extra?: Record<string, string>) {
  const headers: Record<string, string> = {
    apikey: key,
    ...extra,
  };
  // Las llaves JWT legacy (eyJ...) requieren Authorization Bearer; las sb_publishable_/sb_secret_ operan con apikey.
  if (key.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
}

export function getStorageBackend(): StorageBackend {
  return getSupabaseConfig("read") ? "supabase" : "local-json";
}

function mapSupabaseRow(row: SupabaseCertificateRow): SanitaryCertificate {
  return {
    id: row.id,
    code: row.code,
    consecutive: row.consecutive,
    clientName: row.client_name,
    nit: row.nit,
    address: row.address,
    city: row.city,
    serviceType: row.service_type,
    tankType: row.tank_type,
    tankCapacityM3: Number(row.tank_capacity_m3),
    residualChlorineMgL: Number(row.residual_chlorine_mgl),
    executionDate: row.execution_date,
    nextWashDate: row.next_wash_date,
    supervisorName: row.supervisor_name,
    healthActNumber: row.health_act_number,
    observations: row.observations ?? undefined,
    pdfUrl: row.pdf_url,
    hashVerification: row.hash_verification,
    createdAt: row.created_at,
  };
}

function toSupabaseInsert(cert: SanitaryCertificate) {
  return {
    id: cert.id,
    code: cert.code,
    consecutive: cert.consecutive,
    client_name: cert.clientName,
    nit: cert.nit,
    address: cert.address,
    city: cert.city,
    service_type: cert.serviceType,
    tank_type: cert.tankType,
    tank_capacity_m3: cert.tankCapacityM3,
    residual_chlorine_mgl: cert.residualChlorineMgL,
    execution_date: cert.executionDate,
    next_wash_date: cert.nextWashDate,
    supervisor_name: cert.supervisorName,
    health_act_number: cert.healthActNumber,
    observations: cert.observations ?? null,
    pdf_url: cert.pdfUrl ?? null,
    hash_verification: cert.hashVerification,
    created_at: cert.createdAt,
  };
}

async function readLocalStore(): Promise<SanitaryCertificate[]> {
  try {
    const raw = await fs.readFile(LOCAL_DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as SanitaryCertificate[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Archivo aún no creado o ilegible: se inicializa con los registros base.
  }

  await writeLocalStore(SEED_CERTIFICATES);
  return SEED_CERTIFICATES;
}

async function writeLocalStore(records: SanitaryCertificate[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_DATA_FILE), { recursive: true });
  await fs.writeFile(LOCAL_DATA_FILE, JSON.stringify(records, null, 2), "utf-8");
}

export async function listCertificates(): Promise<SanitaryCertificate[]> {
  const sb = getSupabaseConfig("read");
  if (sb && sb.key) {
    const res = await fetch(
      `${sb.url}/rest/v1/certificates?select=*&order=execution_date.desc,created_at.desc`,
      {
        headers: buildSupabaseHeaders(sb.key),
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(`Supabase listCertificates failed (${res.status})`);
    }

    const rows = (await res.json()) as SupabaseCertificateRow[];
    return rows.map(mapSupabaseRow);
  }

  const records = await readLocalStore();
  return [...records].sort((a, b) =>
    b.executionDate.localeCompare(a.executionDate)
  );
}

export async function getCertificateByCode(
  rawCode: string
): Promise<SanitaryCertificate | null> {
  const normalized = decodeURIComponent(rawCode).trim().toUpperCase();
  if (!normalized) return null;

  const sb = getSupabaseConfig("read");
  if (sb && sb.key) {
    const res = await fetch(
      `${sb.url}/rest/v1/certificates?code=eq.${encodeURIComponent(normalized)}&select=*&limit=1`,
      {
        headers: buildSupabaseHeaders(sb.key),
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(`Supabase getCertificateByCode failed (${res.status})`);
    }

    const rows = (await res.json()) as SupabaseCertificateRow[];
    return rows[0] ? mapSupabaseRow(rows[0]) : null;
  }

  const records = await readLocalStore();
  return (
    records.find((item) => item.code.toUpperCase() === normalized) ?? null
  );
}

export async function createCertificate(
  input: CreateCertificateInput
): Promise<SanitaryCertificate> {
  const generated = generateCertificateCode({
    nit: input.nit,
    consecutive: input.consecutive,
    executionDate: input.executionDate,
  });

  const nextWashDate = calculateNextWashDate(input.executionDate);

  const record: SanitaryCertificate = {
    id: randomUUID(),
    code: generated.code,
    consecutive: generated.consecutive,
    clientName: input.clientName.trim(),
    nit: input.nit.trim(),
    address: input.address.trim(),
    city: (input.city ?? "Bogotá D.C.").trim(),
    serviceType: (
      input.serviceType ?? "Lavado y desinfección de tanques de agua potable"
    ).trim(),
    tankType: input.tankType.trim(),
    tankCapacityM3: Number(input.tankCapacityM3),
    residualChlorineMgL: Number(input.residualChlorineMgL),
    executionDate: input.executionDate.trim(),
    nextWashDate,
    supervisorName: (input.supervisorName ?? BRAND.technicalDirector).trim(),
    healthActNumber: (input.healthActNumber ?? BRAND.healthAuthorityAct).trim(),
    observations: input.observations?.trim() || undefined,
    pdfUrl: null,
    hashVerification: generated.hash,
    createdAt: new Date().toISOString(),
  };

  const sb = getSupabaseConfig("write");
  if (sb?.missingServiceKey) {
    throw new Error(
      "Falta configurar SUPABASE_SERVICE_ROLE_KEY en las variables de entorno para emitir nuevos certificados en Supabase."
    );
  }
  if (sb && sb.key) {
    const res = await fetch(`${sb.url}/rest/v1/certificates`, {
      method: "POST",
      headers: buildSupabaseHeaders(sb.key, {
        "Content-Type": "application/json",
        Prefer: "return=representation",
      }),
      body: JSON.stringify(toSupabaseInsert(record)),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Supabase createCertificate failed (${res.status}): ${errText}`);
    }

    const rows = (await res.json()) as SupabaseCertificateRow[];
    return rows[0] ? mapSupabaseRow(rows[0]) : record;
  }

  const records = await readLocalStore();
  const duplicate = records.find(
    (item) => item.code.toUpperCase() === record.code.toUpperCase()
  );
  if (duplicate) {
    throw new Error(
      `Ya existe un certificado con el código ${record.code}. Verifica el consecutivo.`
    );
  }

  const updated = [record, ...records];
  await writeLocalStore(updated);
  return record;
}

export async function updateCertificateByCode(
  rawCode: string,
  input: UpdateCertificateInput
): Promise<SanitaryCertificate | null> {
  const normalized = decodeURIComponent(rawCode).trim().toUpperCase();
  if (!normalized) return null;

  const nextWashDate = calculateNextWashDate(input.executionDate);
  const patchFields = {
    clientName: input.clientName.trim(),
    nit: input.nit.trim(),
    address: input.address.trim(),
    city: (input.city ?? "Bogotá D.C.").trim(),
    serviceType: (
      input.serviceType ?? "Lavado y desinfección de tanques de agua potable"
    ).trim(),
    tankType: input.tankType.trim(),
    tankCapacityM3: Number(input.tankCapacityM3),
    residualChlorineMgL: Number(input.residualChlorineMgL),
    executionDate: input.executionDate.trim(),
    nextWashDate,
    supervisorName: input.supervisorName.trim(),
    healthActNumber: (input.healthActNumber ?? BRAND.healthAuthorityAct).trim(),
    observations: input.observations?.trim() || undefined,
  };

  const sb = getSupabaseConfig("write");
  if (sb?.missingServiceKey) {
    throw new Error(
      "Falta configurar SUPABASE_SERVICE_ROLE_KEY en las variables de entorno para editar certificados en Supabase."
    );
  }
  if (sb && sb.key) {
    const res = await fetch(
      `${sb.url}/rest/v1/certificates?code=eq.${encodeURIComponent(normalized)}`,
      {
        method: "PATCH",
        headers: buildSupabaseHeaders(sb.key, {
          "Content-Type": "application/json",
          Prefer: "return=representation",
        }),
        body: JSON.stringify({
          client_name: patchFields.clientName,
          nit: patchFields.nit,
          address: patchFields.address,
          city: patchFields.city,
          service_type: patchFields.serviceType,
          tank_type: patchFields.tankType,
          tank_capacity_m3: patchFields.tankCapacityM3,
          residual_chlorine_mgl: patchFields.residualChlorineMgL,
          execution_date: patchFields.executionDate,
          next_wash_date: patchFields.nextWashDate,
          supervisor_name: patchFields.supervisorName,
          health_act_number: patchFields.healthActNumber,
          observations: patchFields.observations ?? null,
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(
        `Supabase updateCertificateByCode failed (${res.status}): ${errText}`
      );
    }

    const rows = (await res.json()) as SupabaseCertificateRow[];
    return rows[0] ? mapSupabaseRow(rows[0]) : null;
  }

  const records = await readLocalStore();
  const idx = records.findIndex(
    (item) => item.code.toUpperCase() === normalized
  );
  if (idx === -1) return null;

  const updatedRecord: SanitaryCertificate = {
    ...records[idx],
    ...patchFields,
  };
  const nextRecords = [...records];
  nextRecords[idx] = updatedRecord;
  await writeLocalStore(nextRecords);
  return updatedRecord;
}
