import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Download,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { QuickQuoteForm } from "@/components/home/QuickQuoteForm";
import { ParamoPhoto } from "@/components/ui/ParamoPhoto";
import { BRAND, ROUTES } from "@/lib/constants";
import {
  buildTankWashingPageSchemas,
  TANK_WASHING_FAQS,
} from "@/lib/service-pages-data";

export const metadata: Metadata = {
  title: "Lavado y Desinfección de Tanques de Agua Potable en Bogotá",
  description: `Lavado y desinfección certificada de tanques de agua potable en Bogotá (aéreos, subterráneos y membrana PVC) por ${BRAND.napName}. Concepto Sanitario Favorable Acta ${BRAND.healthAuthorityAct}, Decreto 1575 de 2007 y Resolución 2190 de 1991. Certificado verificable por QR.`,
  alternates: {
    canonical: ROUTES.tankWashingBogota,
  },
  keywords: [
    "lavado de tanques de agua potable Bogotá",
    "desinfección de tanques de agua potable Bogotá",
    "lavado de tanques propiedad horizontal Bogotá",
    "lavado de tanques membrana PVC Bogotá",
    "certificado lavado de tanques Secretaría de Salud Bogotá",
    "Decreto 1575 de 2007 lavado de tanques",
    "Resolución 2190 de 1991 tanques agua potable",
    "Servicios IG SAS",
    "Doctor Agua",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BRAND.siteUrl}${ROUTES.tankWashingBogota}`,
    siteName: BRAND.napName,
    title: `Lavado de Tanques de Agua Potable en Bogotá | ${BRAND.napName}`,
    description: `Concepto Sanitario Favorable Acta ${BRAND.healthAuthorityAct} (${BRAND.healthAuthorityIssuer}). Vigencia semestral verificable por QR.`,
    images: [
      {
        url: "/images/paramo/agua-de-vida.jpg",
        width: 1200,
        height: 800,
        alt: "Fuente de agua limpia del páramo andino que respalda el servicio de lavado y desinfección de tanques en Bogotá de Doctor Agua",
      },
    ],
  },
};

const TANK_CATEGORIES = [
  {
    code: "01.1",
    title: "Tanques subterráneos",
    materials: "Concreto impermeabilizado y fibra de vidrio",
    detail:
      "Extracción controlada de lodos y sedimentos de fondo, cepillado de muros y losa superior, desinfección de válvulas de entrada y succión con personal certificado en espacios confinados.",
  },
  {
    code: "01.2",
    title: "Tanques aéreos y elevados",
    materials: "Polietileno de alta densidad, metálicos y mampostería",
    detail:
      "Operación segura con certificación vigente en trabajo en alturas, limpieza mecánica de paredes, tapa sanitaria y flotadores, verificando hermeticidad frente a vectores externos.",
  },
  {
    code: "01.3",
    title: "Tanques con membrana PVC",
    materials: "Geomembranas y revestimientos termofusionados",
    detail:
      "Protocolo técnico no abrasivo diseñado para proteger uniones termofusionadas y elasticidad de la membrana, eliminando biopelícula sin comprometer la impermeabilización.",
  },
] as const;

const PROTOCOL_STEPS = [
  {
    step: "01",
    title: "Inspección inicial y vaciado controlado",
    detail:
      "Verificación estructural, estado de tapas, ventilaciones, flotadores y registro fotográfico inicial antes de drenar el volumen remanente.",
  },
  {
    step: "02",
    title: "Remoción de sedimentos y lavado mecánico",
    detail:
      "Retiro físico de arenas, limos y biopelícula adherida en piso, paredes y accesorios hidráulicos internos sin emplear químicos corrosivos.",
  },
  {
    step: "03",
    title: "Desinfección con hipoclorito de sodio",
    detail:
      "Aplicación dosificada de solución desinfectante con tiempo de contacto controlado para neutralizar carga microbiológica.",
  },
  {
    step: "04",
    title: "Enjuague sanitario y llenado supervisado",
    detail:
      "Evacuación del agua de desinfección, enjuague con agua potable de red y restablecimiento controlado del nivel operativo.",
  },
  {
    step: "05",
    title: "Medición de cloro residual en campo (mg/L)",
    detail:
      "Lectura directa de cloro residual libre al cierre del procedimiento para validar inocuidad dentro de los rangos exigidos por la normativa.",
  },
  {
    step: "06",
    title: "Informe fotográfico y certificado con QR",
    detail:
      "Emisión del certificado sanitario oficial de SERVICIOS IG SAS con vigencia de 6 meses, código SHA-256 verificable en línea y enlace al Concepto Sanitario.",
  },
] as const;

const AUDIT_DELIVERABLES = [
  {
    document: "Certificado sanitario oficial con código QR",
    normativeRole:
      "Acredita fecha de ejecución, próximo lavado a 6 meses, capacidad en m³ y cloro residual medido (mg/L).",
    verification: "Verificable al instante en serviciosig.co/validar",
  },
  {
    document: `Concepto Sanitario Favorable — Acta ${BRAND.healthAuthorityAct}`,
    normativeRole: `Habilitación vigente expedida por la ${BRAND.healthAuthorityIssuer} el ${BRAND.healthAuthorityDateLabel}.`,
    verification: "Hipervínculo PDF incluido dentro de cada certificado",
  },
  {
    document: "Informe técnico fotográfico antes y después",
    normativeRole:
      "Evidencia visual del estado inicial, proceso de lavado mecánico, desinfección y estado final del tanque.",
    verification: "Entregado a la administración del predio",
  },
  {
    document: "Soporte de seguridad en alturas y espacios confinados",
    normativeRole:
      "Personal técnico certificado y afiliación vigente a seguridad social y ARL para ingreso a copropiedades e instituciones.",
    verification: "Disponible previo a la jornada programada",
  },
] as const;

const SECTORS = [
  "Edificios y conjuntos en propiedad horizontal",
  "Colegios, jardines infantiles y universidades",
  "Clínicas, hospitales, IPS y laboratorios",
  "Hoteles, restaurantes e industria alimentaria",
] as const;

export default function LavadoDeTanquesBogotaPage() {
  const { serviceSchema, breadcrumbSchema, faqSchema } =
    buildTankWashingPageSchemas();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Encabezado editorial de servicio + Ficha técnica verificable */}
      <section className="border-b border-ig-mid/25 bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ig-slate"
          >
            <Link href={ROUTES.home} className="transition-colors hover:text-ig-abyss">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ig-mid" aria-hidden="true" />
            <span className="text-ig-abyss">Lavado de tanques en Bogotá</span>
          </nav>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
                Ingeniería sanitaria · Bogotá D.C. y Sabana
              </p>

              <h1 className="mt-4 text-balance font-heading text-4xl font-bold leading-[1.06] tracking-tight text-ig-abyss sm:text-5xl">
                Lavado y desinfección de tanques de agua potable en Bogotá
              </h1>

              <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-ig-slate sm:text-lg">
                <strong className="font-semibold text-ig-abyss">
                  {BRAND.legalName} ({BRAND.commercialName})
                </strong>{" "}
                ejecuta lavado mecánico y desinfección certificada de tanques
                subterráneos, aéreos y de membrana PVC conforme al{" "}
                <strong className="font-medium text-ig-abyss">
                  Decreto 1575 de 2007
                </strong>{" "}
                y la{" "}
                <strong className="font-medium text-ig-abyss">
                  Resolución 2190 de 1991
                </strong>
                , con respaldo del Concepto Sanitario Favorable{" "}
                <strong className="tabular-data font-semibold text-ig-abyss">
                  Acta {BRAND.healthAuthorityAct}
                </strong>{" "}
                de la {BRAND.healthAuthorityIssuer}.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#cotizar"
                  className="inline-flex items-center gap-2 rounded-md bg-ig-primary px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
                >
                  <span>Solicitar cotización técnica</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <a
                  href={BRAND.healthAuthorityPdfPath}
                  download={BRAND.healthAuthorityPdfFilename}
                  className="inline-flex items-center gap-2 rounded-md border border-ig-mid/45 bg-white px-5 py-3.5 text-sm font-medium text-ig-abyss transition-colors hover:border-ig-abyss hover:bg-ig-mist"
                >
                  <Download className="h-4 w-4 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
                  <span>Concepto Sanitario (PDF)</span>
                </a>

                <Link
                  href={ROUTES.validate}
                  className="inline-flex items-center gap-2 rounded-md border border-ig-mid/35 bg-ig-surface px-5 py-3.5 text-sm font-medium text-ig-abyss transition-colors hover:border-ig-primary"
                >
                  <ShieldCheck className="h-4 w-4 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
                  <span>Validar certificado QR</span>
                </Link>
              </div>
            </div>

            {/* Ficha técnica verificable orientada a inspectores y administradores */}
            <aside className="rounded-md border border-ig-mid/35 bg-ig-abyss p-7 text-white sm:p-8 lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
                Ficha normativa de referencia
              </p>

              <dl className="mt-6 divide-y divide-ig-mid/25 text-sm">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Firma ejecutora
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {BRAND.legalName}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Concepto Sanitario
                  </dt>
                  <dd className="tabular-data text-right font-semibold text-ig-sky">
                    Acta {BRAND.healthAuthorityAct}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Fecha de expedición
                  </dt>
                  <dd className="tabular-data text-right font-medium text-white">
                    {BRAND.healthAuthorityDateLabel}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Vigencia del certificado
                  </dt>
                  <dd className="tabular-data text-right font-medium text-white">
                    {BRAND.validityMonths} meses (semestral)
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Supervisión técnica
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {BRAND.technicalDirector}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Contacto directo
                  </dt>
                  <dd className="tabular-data text-right font-semibold text-white">
                    Tel: {BRAND.phoneLocal}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 border-t border-ig-mid/25 pt-4 text-xs leading-relaxed text-white/75">
                Cobertura operativa en {BRAND.areaServed.join(", ")}.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 01 / Tipos de tanques */}
      <section className="border-b border-ig-mid/25 bg-ig-mist py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
              01 / Tipos de tanques
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss sm:text-4xl">
              Procedimientos específicos según la arquitectura de cada tanque.
            </h2>
          </div>

          <div className="mt-12 grid divide-y divide-ig-mid/25 border-y border-ig-mid/25 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {TANK_CATEGORIES.map((tank) => (
              <article
                key={tank.code}
                className="flex flex-col py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="tabular-data text-xs font-semibold tracking-[0.16em] text-ig-primary">
                  {tank.code}
                </p>
                <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-ig-abyss">
                  {tank.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.1em] text-ig-slate">
                  {tank.materials}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ig-slate">
                  {tank.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / Protocolo técnico en 6 etapas + fotografía editorial */}
      <section className="border-b border-ig-mid/25 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
                02 / Protocolo sanitario
              </p>
              <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss sm:text-4xl">
                Seis etapas documentadas del vaciado a la certificación QR.
              </h2>
              <p className="mt-5 max-w-[55ch] text-base leading-relaxed text-ig-slate">
                Cada intervención sigue el estándar técnico exigido por la{" "}
                {BRAND.healthAuthorityIssuer}, protegiendo la calidad física y
                microbiológica del agua potable en edificaciones residenciales e
                institucionales.
              </p>

              <figure className="mt-8">
                <ParamoPhoto
                  src="/images/paramo/agua-de-vida.jpg"
                  alt="Agua pura en ecosistema de páramo del altiplano cundiboyacense protegida por Doctor Agua en Bogotá"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/3] rounded-md border border-ig-mid/25"
                />
                <figcaption className="mt-2.5 text-xs leading-relaxed text-ig-slate">
                  Altiplano cundiboyacense — Conservamos en cada tanque urbano la
                  pureza con la que el agua nace en la montaña.
                </figcaption>
              </figure>
            </div>

            <ol className="divide-y divide-ig-mid/25 border-y border-ig-mid/25 lg:col-span-7">
              {PROTOCOL_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="tabular-data font-heading text-sm font-bold tracking-[0.14em] text-ig-primary sm:col-span-2">
                    ETAPA {item.step}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-heading text-lg font-bold tracking-tight text-ig-abyss">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ig-slate">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03 / Entregables para auditorías + sectores + enlace cruzado a motobombas */}
      <section className="border-b border-ig-mid/25 bg-ig-surface py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
                03 / Respaldo ante inspección
              </p>
              <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss sm:text-4xl">
                Carpeta sanitaria lista para visitas de la Secretaría de Salud.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ig-slate sm:text-base">
                Tanto administradores de propiedad horizontal como responsables
                de saneamiento en instituciones reciben documentación verificable
                en formato digital PDF e inmediato acceso por código QR.
              </p>

              <ul className="mt-7 space-y-2.5 border-t border-ig-mid/25 pt-6">
                {SECTORS.map((sector) => (
                  <li
                    key={sector}
                    className="flex items-start gap-2.5 text-sm text-ig-abyss"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-ig-primary"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-md border border-ig-mid/30 bg-white">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-ig-mid/25 bg-ig-mist text-xs font-semibold uppercase tracking-[0.12em] text-ig-abyss">
                      <th className="px-5 py-3.5">Entregable</th>
                      <th className="px-5 py-3.5">Alcance normativo</th>
                      <th className="hidden px-5 py-3.5 sm:table-cell">
                        Verificación
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ig-mid/20">
                    {AUDIT_DELIVERABLES.map((row) => (
                      <tr key={row.document} className="align-top">
                        <td className="px-5 py-4 font-semibold text-ig-abyss">
                          {row.document}
                        </td>
                        <td className="px-5 py-4 text-ig-slate">
                          {row.normativeRole}
                        </td>
                        <td className="hidden px-5 py-4 text-xs font-medium text-ig-primary sm:table-cell">
                          {row.verification}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bloque de integración con servicio complementario */}
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-md border border-ig-mid/30 bg-white p-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <FileCheck2
                    className="mt-0.5 h-5 w-5 shrink-0 text-ig-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-heading text-sm font-bold text-ig-abyss">
                      ¿Necesitas revisar el cuarto de bombas en la misma jornada?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ig-slate">
                      Coordinamos el lavado semestral de tanques junto con el
                      mantenimiento preventivo de motobombas y sistemas
                      hidroneumáticos.
                    </p>
                  </div>
                </div>
                <Link
                  href={ROUTES.pumpMaintenanceBogota}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-ig-abyss bg-white px-4 py-2.5 text-xs font-semibold text-ig-abyss transition-colors hover:bg-ig-abyss hover:text-white"
                >
                  <span>Ver motobombas</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 / Preguntas frecuentes normativas (GEO + FAQPage JSON-LD) */}
      <section className="border-b border-ig-mid/25 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
                04 / Guía normativa
              </p>
              <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss">
                Preguntas frecuentes sobre lavado de tanques en Bogotá.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ig-slate">
                Respuestas técnicas verificables sobre periodicidad, documentos
                de la Secretaría de Salud y tipos de tanque.
              </p>
            </div>

            <div className="divide-y divide-ig-mid/25 border-y border-ig-mid/25 lg:col-span-8">
              {TANK_WASHING_FAQS.map((item, idx) => (
                <article key={item.id} className="py-5">
                  <details open={idx === 0} className="group">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-heading text-base font-semibold text-ig-abyss sm:text-lg [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="tabular-data shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-ig-primary"
                      >
                        0{idx + 1}
                      </span>
                    </summary>
                    <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ig-slate sm:text-[0.9375rem]">
                      {item.answer}
                    </p>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 / Cotización técnica */}
      <section id="cotizar" className="bg-ig-mist py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
              05 / Cotización técnica
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss sm:text-4xl">
              Programa el lavado y desinfección de tus tanques en Bogotá.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ig-slate sm:text-base">
              Indica el tipo de edificación, cantidad de tanques y capacidad
              aproximada en m³ para recibir propuesta técnica directa del{" "}
              {BRAND.technicalDirector}.
            </p>
          </div>

          <div className="mt-10">
            <QuickQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
