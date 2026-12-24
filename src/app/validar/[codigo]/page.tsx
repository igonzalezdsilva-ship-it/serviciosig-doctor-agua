import type { Metadata } from "next";
import Link from "next/link";
import QRCode from "qrcode";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Download,
  Droplets,
  FileCheck2,
  FileSearch,
  MessageCircle,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  buildRenewalWhatsAppUrl,
  evaluateCertificateStatus,
  formatLongSpanishDate,
  getCertificateValidationUrl,
} from "@/lib/certificates";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedWhatsAppLink";
import { BRAND, ROUTES } from "@/lib/constants";
import { getCertificateByCode } from "@/lib/db/certificates-repo";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ codigo: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { codigo } = await params;
  const normalized = decodeURIComponent(codigo).trim().toUpperCase();
  return {
    title: `Validación Certificado ${normalized}`,
    description: `Verificación oficial del certificado sanitario ${normalized} emitido por ${BRAND.napName}.`,
  };
}

export default async function ValidarCodigoPage({ params }: PageProps) {
  const { codigo } = await params;
  const normalizedCode = decodeURIComponent(codigo).trim().toUpperCase();
  const certificate = await getCertificateByCode(normalizedCode);

  if (!certificate) {
    return (
      <div className="bg-ig-surface py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <div className="rounded-md border border-ig-mid/30 bg-white p-8">
            <FileSearch
              className="h-6 w-6 text-ig-primary"
              strokeWidth={1.75}
              aria-hidden="true"
            />

            <h1 className="mt-5 font-heading text-2xl font-bold tracking-tight text-ig-abyss sm:text-3xl">
              Certificado no encontrado:{" "}
              <span className="tabular-data">{normalizedCode}</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-ig-slate">
              No existe ningún registro en el sistema oficial de{" "}
              {BRAND.legalName} con ese código. Verifica los caracteres exactos
              del documento (formato{" "}
              <span className="tabular-data font-medium text-ig-abyss">
                DA-AÑO-CONSECUTIVO-HASH4
              </span>
              ) o comunícate con nuestra dirección técnica.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ROUTES.validate}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ig-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Consultar otro código</span>
              </Link>

              <TrackedWhatsAppLink
                location="validar"
                label="validar_no_encontrado_whatsapp"
                customMessage={`Hola ${BRAND.technicalDirector}, necesito verificar la autenticidad del certificado con código ${normalizedCode}.`}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ig-mid/40 bg-white px-5 py-2.5 text-sm font-medium text-ig-abyss transition-colors hover:bg-ig-mist"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Validar por WhatsApp</span>
              </TrackedWhatsAppLink>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const statusInfo = evaluateCertificateStatus(
    certificate.executionDate,
    certificate.nextWashDate
  );
  const validationUrl = getCertificateValidationUrl(certificate.code);
  const pdfDownloadHref = `/api/certificates/${encodeURIComponent(certificate.code)}/pdf`;
  const renewalWhatsAppHref = buildRenewalWhatsAppUrl(certificate);

  const qrDataUrl = await QRCode.toDataURL(validationUrl, {
    width: 240,
    margin: 1,
    errorCorrectionLevel: "M",
    color: {
      dark: "#08263A",
      light: "#FFFFFF",
    },
  });

  const isExpired = statusInfo.isExpired;
  const isMonthFive = statusInfo.isMonthFiveAlert;

  return (
    <div className="bg-ig-surface py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={ROUTES.validate}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ig-slate transition-colors hover:text-ig-abyss"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Consultar otro código</span>
          </Link>

          <a
            href={pdfDownloadHref}
            download={`Certificado-${certificate.code}.pdf`}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-ig-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Descargar Certificado Oficial (PDF)</span>
          </a>
        </div>

        <article className="overflow-hidden rounded-md border border-ig-mid/30 bg-white">
          {/* Encabezado oficial con logotipo corporativo SERVICIOS IG */}
          <div className="border-b-2 border-ig-primary bg-ig-abyss px-6 py-7 text-white sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <BrandLogo variant="white" href={null} />

              <a
                href={BRAND.healthAuthorityPdfPath}
                download={BRAND.healthAuthorityPdfFilename}
                className="tabular-data inline-flex items-center gap-1.5 rounded-sm border border-ig-mid/45 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-ig-sky transition-colors hover:border-ig-sky hover:bg-white/[0.12] hover:text-white"
              >
                <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Concepto Sanitario Favorable · Acta {certificate.healthActNumber} (PDF)</span>
              </a>
            </div>

            <div className="mt-6 border-t border-ig-mid/25 pt-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
                Ficha oficial de autenticidad
              </p>
              <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Certificado Sanitario{" "}
                <span className="tabular-data text-ig-sky">{certificate.code}</span>
              </h1>
              <p className="mt-2 text-sm text-white/80">
                {BRAND.healthAuthorityIssuer} · {BRAND.normativeReference}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            {/* Banner de estado dinámico */}
            <div
              role="status"
              className={`rounded-sm border p-5 ${
                isExpired
                  ? "border-[#C73838]/35 bg-[#FDF2F2] text-[#7A1C1C]"
                  : isMonthFive
                    ? "border-[#C68A2B]/40 bg-[#FEF7E7] text-ig-abyss"
                    : "border-[#0F6B4A]/25 bg-[#ECF7F1] text-[#0F6B4A]"
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  {isExpired ? (
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B42318]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0F6B4A]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex rounded-sm px-3 py-0.5 font-heading text-xs font-bold tracking-[0.06em] ${
                          isExpired
                            ? "bg-[#B42318] text-white"
                            : "bg-[#0F6B4A] text-white"
                        }`}
                      >
                        {statusInfo.publicBadgeLabel}
                      </span>

                      {isMonthFive && (
                        <span className="inline-flex items-center gap-1 rounded-sm border border-[#C68A2B]/45 bg-white px-2.5 py-0.5 text-xs font-semibold text-[#9A6314]">
                          <CalendarClock className="h-3.5 w-3.5" strokeWidth={2} />
                          Mes 5 · Renovación próxima
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-ig-abyss/90">
                      {statusInfo.statusDescription}
                    </p>
                  </div>
                </div>

                {statusInfo.needsRenewalCta && (
                  <a
                    href={renewalWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-ig-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Agendar renovación semestral por WhatsApp</span>
                  </a>
                )}
              </div>
            </div>

            {/* Datos verificados + QR */}
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                <div className="border-b border-ig-mid/25 pb-4 sm:col-span-2">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                    Cliente / Razón social verificada
                  </dt>
                  <dd className="mt-1 font-heading text-lg font-bold text-ig-abyss">
                    {certificate.clientName}
                  </dd>
                  <dd className="tabular-data mt-0.5 text-xs font-medium text-ig-slate">
                    NIT: {certificate.nit}
                  </dd>
                </div>

                <div className="border-b border-ig-mid/25 pb-4 sm:col-span-2">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                    Dirección del predio
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ig-abyss">
                    {certificate.address}
                  </dd>
                </div>

                <div className="border-b border-ig-mid/25 pb-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                    Tipo y capacidad del tanque
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ig-abyss">
                    {certificate.tankType}
                  </dd>
                  <dd className="tabular-data mt-0.5 text-sm font-medium text-ig-primary">
                    Capacidad: {certificate.tankCapacityM3.toFixed(1)} m³
                  </dd>
                </div>

                <div className="border-b border-ig-mid/25 pb-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                    Cloro residual medido
                  </dt>
                  <dd className="tabular-data mt-1 inline-flex items-center gap-1.5 font-heading text-lg font-bold text-ig-primary">
                    <Droplets className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{certificate.residualChlorineMgL.toFixed(1)} mg/L</span>
                  </dd>
                  <dd className="mt-0.5 text-xs text-ig-slate">
                    Desinfección controlada con hipoclorito de sodio
                  </dd>
                </div>

                <div className="border-b border-ig-mid/25 pb-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                    Fecha de ejecución
                  </dt>
                  <dd className="tabular-data mt-1 font-heading text-base font-semibold text-ig-abyss">
                    {formatLongSpanishDate(certificate.executionDate)}
                  </dd>
                </div>

                <div className="border-b border-ig-mid/25 pb-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                    Próximo lavado obligatorio (6 meses)
                  </dt>
                  <dd
                    className={`tabular-data mt-1 font-heading text-base font-semibold ${
                      isExpired ? "text-[#B42318]" : "text-ig-primary"
                    }`}
                  >
                    {formatLongSpanishDate(certificate.nextWashDate)}
                  </dd>
                </div>

                <div className="border-b border-ig-mid/25 pb-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                    Acta de Concepto Sanitario
                  </dt>
                  <dd className="tabular-data mt-1 text-sm font-semibold text-ig-abyss">
                    {certificate.healthActNumber}
                  </dd>
                  <dd className="mt-0.5 text-xs text-ig-slate">
                    {BRAND.healthAuthorityIssuer}
                  </dd>
                  <dd className="mt-2">
                    <a
                      href={BRAND.healthAuthorityPdfPath}
                      download={BRAND.healthAuthorityPdfFilename}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ig-primary underline decoration-ig-primary/50 underline-offset-4 transition-colors hover:text-ig-abyss hover:decoration-ig-abyss"
                    >
                      <Download
                        className="h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Descargar Concepto Sanitario (PDF)</span>
                    </a>
                  </dd>
                </div>

                <div className="border-b border-ig-mid/25 pb-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                    Supervisor responsable
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ig-abyss">
                    {certificate.supervisorName}
                  </dd>
                  <dd className="mt-0.5 text-xs text-ig-slate">
                    {BRAND.legalName}
                  </dd>
                </div>

                {certificate.observations && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
                      Protocolo y observaciones técnicas
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ig-slate">
                      {certificate.observations}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Sello QR y descarga oficial */}
              <aside className="flex flex-col justify-between rounded-md border border-ig-mid/35 bg-ig-mist p-5 lg:col-span-4">
                <div className="text-left">
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-ig-abyss">
                    Sello de verificación QR
                  </p>
                  <div className="mt-4 inline-flex rounded-sm border border-ig-mid/30 bg-white p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={qrDataUrl}
                      alt={`Código QR de validación oficial de SERVICIOS IG SAS para el certificado ${certificate.code}`}
                      width={168}
                      height={168}
                      className="h-[168px] w-[168px]"
                    />
                  </div>
                  <p
                    data-testid="qr-validation-url"
                    className="mt-3 break-all text-[0.75rem] font-medium text-ig-abyss"
                  >
                    {validationUrl}
                  </p>
                  <p className="tabular-data mt-1 text-[0.6875rem] text-ig-slate">
                    Hash SHA-256: {certificate.hashVerification} · Consecutivo:{" "}
                    {certificate.consecutive}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-ig-mid/25 pt-5">
                  <a
                    href={pdfDownloadHref}
                    download={`Certificado-${certificate.code}.pdf`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ig-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Descargar PDF con QR</span>
                  </a>

                  <a
                    href={BRAND.healthAuthorityPdfPath}
                    download={BRAND.healthAuthorityPdfFilename}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-ig-mid/50 bg-white px-4 py-2.5 text-xs font-semibold text-ig-abyss transition-colors hover:border-ig-abyss hover:bg-ig-abyss hover:text-white"
                  >
                    <FileCheck2 className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Descargar Concepto Sanitario (PDF)</span>
                  </a>

                  {statusInfo.needsRenewalCta && (
                    <a
                      href={renewalWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-ig-abyss bg-white px-4 py-2.5 text-xs font-semibold text-ig-abyss transition-colors hover:bg-ig-abyss hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>Agendar renovación por WhatsApp</span>
                    </a>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
