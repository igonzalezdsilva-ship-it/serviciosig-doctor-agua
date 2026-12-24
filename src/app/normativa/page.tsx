import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  MessageCircle,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedWhatsAppLink";
import { BRAND, ROUTES } from "@/lib/constants";
import { buildNormativeArticleSchema } from "@/lib/seo-schema";

export const metadata: Metadata = {
  title:
    "Guía 2026–2027: Normativa Obligatoria de Lavado de Tanques de Agua Potable en Bogotá",
  description:
    "Guía técnica para administradores de propiedad horizontal, hoteles, colegios, clínicas y empresas sobre el Decreto 1575 de 2007, Resolución 2190 de 1991 (lavado cada 6 meses), Resolución 2115 de 2007 y validación QR en Bogotá.",
  alternates: {
    canonical: ROUTES.normativa,
  },
  keywords: [
    "normativa lavado de tanques de agua potable Bogotá",
    "Decreto 1575 de 2007 tanques agua potable",
    "Resolución 2190 de 1991 lavado cada 6 meses",
    "Resolución 2115 de 2007 calidad agua potable",
    "empresa con concepto sanitario Secretaría de Salud Bogotá",
    "certificado de lavado de tanques con validación QR",
  ],
  openGraph: {
    type: "article",
    locale: "es_CO",
    url: `${BRAND.siteUrl}${ROUTES.normativa}`,
    siteName: BRAND.napName,
    title:
      "Guía 2026–2027 para Administradores: Normativa Obligatoria de Lavado de Tanques en Bogotá",
    description:
      "Todo lo que debe cumplir una edificación en Bogotá ante la Secretaría Distrital de Salud (Decreto 1575/2007, Res. 2190/1991 y Res. 2115/2007).",
    images: [
      {
        url: "/images/paramo/hero-paramo.webp",
        width: 1600,
        height: 721,
        alt: "Guía normativa de lavado y desinfección de tanques de agua potable en Bogotá — Doctor Agua",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Guía 2026–2027: Normativa de Lavado de Tanques en Bogotá (Decreto 1575 y Res. 2190)",
    description:
      "Requisitos obligatorios cada 6 meses y cómo verificar el Concepto Sanitario Favorable y certificado QR.",
    images: ["/images/paramo/hero-paramo.webp"],
  },
};

export default function NormativaPage() {
  const articleSchema = buildNormativeArticleSchema();

  return (
    <div className="bg-ig-surface py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="mb-8 flex items-center gap-2 text-xs font-medium text-ig-slate"
        >
          <Link href={ROUTES.home} className="hover:text-ig-abyss">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ig-abyss">Guía Normativa Bogotá</span>
        </nav>

        {/* Encabezado editorial */}
        <header className="rounded-md border border-ig-mid/30 bg-white p-7 sm:p-11">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-ig-mid/35 bg-ig-mist px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-ig-primary">
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              Guía Técnica B2B · 2026–2027
            </span>
            <span className="tabular-data text-xs text-ig-slate">
              Actualizado: diciembre 2026 · Cobertura {BRAND.city}
            </span>
          </div>

          <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-ig-abyss sm:text-4xl lg:text-[2.65rem]">
            Guía 2026–2027 para Administradores: Normativa Obligatoria de Lavado
            de Tanques de Agua Potable en Bogotá (Decreto 1575 y Resolución 2190)
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ig-slate sm:text-lg">
            Si administras un conjunto residencial, edificio de propiedad
            horizontal, hotel, colegio, clínica o planta empresarial en Bogotá
            D.C., mantener el sistema de almacenamiento de agua potable al día no
            es opcional: es una obligación sanitaria fiscalizada por la{" "}
            <strong className="font-semibold text-ig-abyss">
              Secretaría Distrital de Salud de Bogotá
            </strong>
            . Aquí tienes la hoja de ruta técnica para cumplir sin riesgos de
            sanciones ni hallazgos en inspección.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-ig-mid/25 pt-6 text-xs text-ig-slate">
            <span className="inline-flex items-center gap-1.5 font-medium text-ig-abyss">
              <ShieldCheck className="h-4 w-4 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
              Concepto Sanitario Favorable vigente: Acta {BRAND.healthAuthorityAct}
            </span>
            <span aria-hidden="true">·</span>
            <span>Por {BRAND.napName}</span>
          </div>
        </header>

        {/* Cuerpo del artículo */}
        <div className="mt-10 space-y-10 rounded-md border border-ig-mid/30 bg-white p-7 sm:p-11">
          <section aria-labelledby="marco-legal">
            <h2
              id="marco-legal"
              className="font-heading text-2xl font-bold tracking-tight text-ig-abyss"
            >
              1. ¿Qué exige exactamente la normativa colombiana vigente?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ig-slate sm:text-base">
              En Bogotá D.C. y Colombia, tres normas definen la responsabilidad
              de toda edificación que cuente con tanques aéreos, subterráneos o
              de membrana PVC para almacenamiento de agua de consumo humano:
            </p>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-ig-slate sm:text-base">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-ig-primary" strokeWidth={2} aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ig-abyss">
                    Decreto 1575 de 2007 (Art. 10):
                  </strong>{" "}
                  establece el Sistema para la Protección y Control de la Calidad
                  del Agua para Consumo Humano y obliga a los usuarios y
                  administradores a lavar y desinfectar los tanques de
                  almacenamiento domiciliarios y colectivos{" "}
                  <strong className="font-semibold text-ig-abyss">
                    como mínimo cada seis (6) meses
                  </strong>
                  .
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-ig-primary" strokeWidth={2} aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ig-abyss">
                    Resolución 2190 de 1991 (Secretaría Distrital de Salud):
                  </strong>{" "}
                  reglamenta en Bogotá las condiciones técnicas para el lavado y
                  desinfección de tanques, la desinfección con hipoclorito
                  controlado y exige contratar exclusivamente empresas con{" "}
                  <strong className="font-semibold text-ig-abyss">
                    Concepto Sanitario Favorable vigente
                  </strong>
                  .
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-ig-primary" strokeWidth={2} aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ig-abyss">
                    Resolución 2115 de 2007:
                  </strong>{" "}
                  fija los parámetros fisicoquímicos y microbiológicos del agua
                  potable (como cloro residual libre entre 0.3 y 2.0 mg/L y pH
                  entre 6.5 y 9.0) que deben verificarse tras el servicio.
                </span>
              </li>
            </ul>
          </section>

          <section aria-labelledby="frecuencia-obligatoria" className="border-t border-ig-mid/25 pt-9">
            <h2
              id="frecuencia-obligatoria"
              className="flex items-center gap-2.5 font-heading text-2xl font-bold tracking-tight text-ig-abyss"
            >
              <CalendarClock className="h-6 w-6 shrink-0 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
              <span>2. Periodicidad semestral y control de vencimientos</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ig-slate sm:text-base">
              Todo certificado de lavado de tanques en Bogotá tiene una vigencia
              máxima de <strong className="font-semibold text-ig-abyss">6 meses</strong>.
              Esperar al vencimiento expone a la copropiedad o empresa a
              requerimientos sanitarios, acumulación de sedimentos y pérdida de
              calidad bacteriológica. Por eso en {BRAND.napName} recomendamos
              programar el servicio en el <strong>mes 5</strong>, antes de que
              venza el acta vigente.
            </p>
          </section>

          <section aria-labelledby="checklist-empresa" className="border-t border-ig-mid/25 pt-9">
            <h2
              id="checklist-empresa"
              className="flex items-center gap-2.5 font-heading text-2xl font-bold tracking-tight text-ig-abyss"
            >
              <FileCheck2 className="h-6 w-6 shrink-0 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
              <span>3. Checklist para contratar una empresa autorizada en Bogotá</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ig-slate sm:text-base">
              Antes de aprobar una cotización en consejo de administración o área
              de compras, verifica estos 5 requisitos documentales:
            </p>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ig-slate sm:text-base">
              <li>
                <strong className="font-semibold text-ig-abyss">
                  Concepto Sanitario Favorable vigente
                </strong>{" "}
                expedido por la Secretaría Distrital de Salud de Bogotá (en{" "}
                {BRAND.napName} puedes descargar nuestra Acta{" "}
                <a
                  href={BRAND.healthAuthorityPdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ig-primary underline hover:text-ig-abyss"
                >
                  {BRAND.healthAuthorityAct}
                </a>
                ).
              </li>
              <li>
                <strong className="font-semibold text-ig-abyss">
                  Certificado de lavado de tanques con validación QR
                </strong>{" "}
                en línea para que cualquier inspector o residente compruebe la
                autenticidad del documento en tiempo real.
              </li>
              <li>
                <strong className="font-semibold text-ig-abyss">
                  Protocolo técnico completo:
                </strong>{" "}
                vaciado controlado, lavado mecánico a presión, cepillado de muros
                y piso, desinfección con dosificación de hipoclorito, enjuague y
                medición de cloro residual y pH.
              </li>
              <li>
                <strong className="font-semibold text-ig-abyss">
                  Informe fotográfico antes y después
                </strong>{" "}
                junto con diagnóstico estructural del tanque (fisuras, tapas
                herméticas, válvulas de flotador y sellos).
              </li>
              <li>
                <strong className="font-semibold text-ig-abyss">
                  Revisión del cuarto de bombas y sistemas hidroneumáticos:
                </strong>{" "}
                aprovechar la jornada de lavado para inspeccionar motobombas,
                tableros y tanques hidroacumuladores evita paradas de suministro.
              </li>
            </ol>
          </section>

          <section aria-labelledby="validacion-qr" className="border-t border-ig-mid/25 pt-9">
            <h2
              id="validacion-qr"
              className="flex items-center gap-2.5 font-heading text-2xl font-bold tracking-tight text-ig-abyss"
            >
              <QrCode className="h-6 w-6 shrink-0 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
              <span>4. Cómo validar un certificado sanitario con código QR</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ig-slate sm:text-base">
              Todos los certificados emitidos por {BRAND.napName} incluyen un
              código QR único y un hash SHA-256 verificable en{" "}
              <Link
                href={ROUTES.validate}
                className="font-medium text-ig-primary underline hover:text-ig-abyss"
              >
                serviciosig.co/validar
              </Link>
              . Al escanearlo, el inspector visualiza la fecha de ejecución,
              próximo lavado semestral, parámetros medidos y estado de vigencia
              en tiempo real.
            </p>
          </section>

          {/* Enlaces a guías técnicas complementarias */}
          <section
            aria-label="Más guías técnicas para administradores"
            className="grid gap-4 border-t border-ig-mid/25 pt-9 sm:grid-cols-2"
          >
            <Link
              href={ROUTES.normativaChecklist}
              className="group rounded-md border border-ig-mid/30 bg-ig-mist/70 p-5 transition-colors hover:border-ig-primary hover:bg-white"
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ig-primary">
                Guía práctica · Inspección
              </p>
              <h3 className="mt-1.5 font-heading text-base font-bold text-ig-abyss group-hover:text-ig-primary">
                Checklist de Inspección de la Secretaría de Salud de Bogotá
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ig-slate">
                Los 8 puntos documentales y físicos que revisan los inspectores
                en conjuntos, colegios, hoteles y clínicas.
              </p>
            </Link>

            <Link
              href={ROUTES.normativaCostos}
              className="group rounded-md border border-ig-mid/30 bg-ig-mist/70 p-5 transition-colors hover:border-ig-primary hover:bg-white"
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ig-primary">
                Guía de presupuesto B2B
              </p>
              <h3 className="mt-1.5 font-heading text-base font-bold text-ig-abyss group-hover:text-ig-primary">
                ¿Cuánto cuesta el lavado de tanques de agua potable en Bogotá?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ig-slate">
                Factores técnicos de cotización y entregables obligatorios para
                aprobar en consejo de administración.
              </p>
            </Link>
          </section>

          {/* Enlaces internos a páginas de servicios */}
          <section
            aria-label="Servicios relacionados"
            className="grid gap-4 border-t border-ig-mid/25 pt-9 sm:grid-cols-2"
          >
            <Link
              href={ROUTES.tankWashingBogota}
              className="group rounded-md border border-ig-mid/30 bg-ig-surface p-5 transition-colors hover:border-ig-primary hover:bg-white"
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ig-primary">
                Servicio especializado
              </p>
              <h3 className="mt-1.5 font-heading text-base font-bold text-ig-abyss group-hover:text-ig-primary">
                Lavado y desinfección de tanques de agua potable en Bogotá
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ig-slate">
                Tanques aéreos, subterráneos y membrana PVC con certificación QR
                y concepto sanitario vigente.
              </p>
            </Link>

            <Link
              href={ROUTES.pumpMaintenanceBogota}
              className="group rounded-md border border-ig-mid/30 bg-ig-surface p-5 transition-colors hover:border-ig-primary hover:bg-white"
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ig-primary">
                Cuartos de bombas
              </p>
              <h3 className="mt-1.5 font-heading text-base font-bold text-ig-abyss group-hover:text-ig-primary">
                Mantenimiento de motobombas y sistemas hidroneumáticos en Bogotá
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ig-slate">
                Mantenimiento preventivo y correctivo para propiedad horizontal,
                hoteles, clínicas, colegios e industria.
              </p>
            </Link>
          </section>

          {/* CTA Final */}
          <section
            aria-labelledby="cta-normativa"
            className="rounded-md bg-ig-abyss p-7 text-white sm:p-9"
          >
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
              Cumplimiento garantizado · Acta {BRAND.healthAuthorityAct}
            </p>
            <h2
              id="cta-normativa"
              className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              ¿Necesitas programar el lavado de tanques o mantenimiento de
              motobombas en tu edificación?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              Recibe tu propuesta técnica con visita de diagnóstico en Bogotá
              D.C. Atención directa por ingeniería al{" "}
              <strong className="font-semibold text-white">
                {BRAND.phoneLocal}
              </strong>
              .
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ROUTES.quoteAnchor}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ig-primary px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ig-abyss"
              >
                <span>Ir al cotizador rápido</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <TrackedWhatsAppLink
                location="normativa"
                label="cta_guia_normativa"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-ig-abyss"
              >
                <MessageCircle className="h-4 w-4 text-ig-sky" strokeWidth={1.75} aria-hidden="true" />
                <span>Cotizar por WhatsApp ({BRAND.phoneLocal})</span>
              </TrackedWhatsAppLink>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
