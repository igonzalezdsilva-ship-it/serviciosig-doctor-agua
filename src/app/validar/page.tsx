import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, QrCode } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CertificateLookupForm } from "@/components/validar/CertificateLookupForm";
import { evaluateCertificateStatus } from "@/lib/certificates";
import { BRAND, ROUTES } from "@/lib/constants";
import { listCertificates } from "@/lib/db/certificates-repo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Validar Certificado de Lavado de Tanques con QR",
  description: `Portal oficial de verificación QR de certificados sanitarios de lavado y desinfección de tanques de agua potable emitidos por ${BRAND.napName} en Bogotá (Concepto Sanitario Favorable Acta ${BRAND.healthAuthorityAct}).`,
  alternates: {
    canonical: ROUTES.validate,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BRAND.siteUrl}${ROUTES.validate}`,
    siteName: BRAND.napName,
    title: `Portal Oficial de Validación QR | ${BRAND.napName}`,
    description: `Verifica en línea la autenticidad y vigencia semestral de certificados de lavado y desinfección de tanques en Bogotá (Acta ${BRAND.healthAuthorityAct}).`,
    images: [
      {
        url: "/images/paramo/hero-paramo.webp",
        width: 1600,
        height: 721,
        alt: "Portal oficial de validación de certificados sanitarios Doctor Agua — SERVICIOS IG S.A.S.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Validar Certificado Sanitario QR | ${BRAND.napName}`,
    description: `Consulta pública de certificados de lavado de tanques de agua potable en Bogotá (Acta ${BRAND.healthAuthorityAct}).`,
    images: ["/images/paramo/hero-paramo.webp"],
  },
};

export default async function ValidarPage() {
  // En producción no listamos clientes reales públicamente; solo en desarrollo mostramos accesos de prueba.
  const sampleCertificates =
    process.env.NODE_ENV === "production"
      ? []
      : (await listCertificates()).slice(0, 4);

  return (
    <div className="bg-ig-surface py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="rounded-md border border-ig-mid/30 bg-white p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ig-mid/25 pb-6">
            <BrandLogo variant="color" href={null} />
            <span className="tabular-data rounded-sm border border-ig-mid/35 bg-ig-mist px-3 py-1 text-xs font-medium text-ig-abyss">
              Acta {BRAND.healthAuthorityAct}
            </span>
          </div>

          <p className="mt-7 text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
            Verificación pública · Trazabilidad QR
          </p>

          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ig-abyss sm:text-4xl">
            Portal oficial de validación de certificados sanitarios
          </h1>

          <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-ig-slate sm:text-base">
            Consulta pública para clientes, administraciones e inspectores de la
            Secretaría Distrital de Salud de Bogotá. Verifica en segundos la
            autenticidad, parámetros medidos y vigencia semestral de cada
            certificado emitido por {BRAND.napName}.
          </p>

          <div className="mt-8">
            <CertificateLookupForm />
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-sm border border-ig-mid/25 bg-ig-mist p-4 text-xs leading-relaxed text-ig-slate">
            <QrCode
              className="mt-0.5 h-4 w-4 shrink-0 text-ig-primary"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <p>
              Cada certificado oficial en PDF incorpora un código QR único que
              dirige directamente a{" "}
              <span className="font-medium text-ig-abyss">
                https://serviciosig.co/validar/[codigo]
              </span>{" "}
              y un hash criptográfico SHA-256 de 4 caracteres que respalda su
              integridad.
            </p>
          </div>

          {sampleCertificates.length > 0 && (
            <div className="mt-8 border-t border-ig-mid/25 pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ig-slate">
                Certificados disponibles para verificación inmediata
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {sampleCertificates.map((cert) => {
                  const statusInfo = evaluateCertificateStatus(
                    cert.executionDate,
                    cert.nextWashDate
                  );
                  const chipTone =
                    statusInfo.status === "vencido"
                      ? "bg-[#FCECEC] text-[#8F1D1D]"
                      : statusInfo.status === "por_vencer"
                        ? "bg-[#FEF7E7] text-[#9A6314]"
                        : "bg-[#ECF7F1] text-[#0F6B4A]";
                  const chipLabel =
                    statusInfo.status === "vencido"
                      ? "Vencido"
                      : statusInfo.status === "por_vencer"
                        ? "Mes 5 · Por vencer"
                        : "Vigente";

                  return (
                    <Link
                      key={cert.code}
                      href={ROUTES.validateCode(cert.code)}
                      className="group flex flex-col justify-between gap-2 rounded-sm border border-ig-mid/25 bg-ig-surface p-3.5 transition-colors hover:border-ig-primary hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="tabular-data font-heading text-xs font-bold text-ig-abyss">
                          {cert.code}
                        </span>
                        <span
                          className={`rounded-sm px-2 py-0.5 text-[0.6875rem] font-medium ${chipTone}`}
                        >
                          {chipLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs text-ig-slate">
                          {cert.clientName}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-ig-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
