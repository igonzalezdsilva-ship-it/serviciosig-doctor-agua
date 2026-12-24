import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Droplets,
  MessageCircle,
  Wrench,
} from "lucide-react";
import { QuickQuoteForm } from "@/components/home/QuickQuoteForm";
import { ParamoPhoto } from "@/components/ui/ParamoPhoto";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedWhatsAppLink";
import { BRAND, ROUTES } from "@/lib/constants";
import {
  buildPumpMaintenancePageSchemas,
  PUMP_MAINTENANCE_FAQS,
} from "@/lib/service-pages-data";

export const metadata: Metadata = {
  title: "Mantenimiento de Motobombas y Sistemas Hidroneumáticos en Bogotá",
  description: `Mantenimiento preventivo y correctivo de motobombas, sistemas hidroneumáticos, cuartos de bombas y montajes hidráulicos en Bogotá y la Sabana por ${BRAND.napName}. Diagnóstico técnico, calibración de presión y reparación de fugas.`,
  alternates: {
    canonical: ROUTES.pumpMaintenanceBogota,
  },
  keywords: [
    "mantenimiento de motobombas Bogotá",
    "mantenimiento sistemas hidroneumáticos Bogotá",
    "mantenimiento cuartos de bombas Bogotá",
    "reparación de motobombas edificios Bogotá",
    "sistemas de presión constante Bogotá",
    "montajes hidráulicos Bogotá",
    "cambio de sellos mecánicos motobombas Bogotá",
    "Servicios IG SAS",
    "Doctor Agua",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BRAND.siteUrl}${ROUTES.pumpMaintenanceBogota}`,
    siteName: BRAND.napName,
    title: `Mantenimiento de Motobombas y Sistemas Hidroneumáticos en Bogotá | ${BRAND.napName}`,
    description: `Mantenimiento preventivo, correctivo, diagnóstico de cuartos de bombas y montajes hidráulicos completos en Bogotá D.C. y la Sabana.`,
    images: [
      {
        url: "/images/paramo/nacimiento-paramo.jpg",
        width: 1200,
        height: 800,
        alt: "Corriente hídrica natural del páramo andino que respalda la ingeniería hidráulica y mantenimiento de motobombas de Doctor Agua en Bogotá",
      },
    ],
  },
};

const PUMP_MODALITIES = [
  {
    code: "01.1",
    title: "Mantenimiento preventivo programado",
    scope: "Rutinas trimestrales o semestrales en cuartos de bombas",
    detail:
      "Calibración de presión de arranque y parada, verificación de precarga en tanques hidroacumuladores, inspección de tableros de alternancia y lectura de amperaje para evitar paradas no programadas.",
  },
  {
    code: "01.2",
    title: "Mantenimiento correctivo y fugas",
    scope: "Intervención sobre fallas mecánicas, hidráulicas o eléctricas",
    detail:
      "Cambio de sellos mecánicos y rodamientos, sustitución de válvulas cheque y compuerta, cambio de membranas en hidroacumuladores, ajuste de presostatos y corrección de fugas en colectores.",
  },
  {
    code: "01.3",
    title: "Montajes hidráulicos completos",
    scope: "Renovación y puesta en marcha de sistemas de bombeo",
    detail:
      "Suministro e instalación de equipos de presión constante, bombas alternadas centrífugas o multietapa, colectores de succión y descarga, tableros de control y protecciones por bajo nivel.",
  },
] as const;

const HYDRAULIC_CHECKLIST = [
  "Medición y ajuste de presión de arranque y parada en manómetros y presostatos.",
  "Verificación y recarga de presión de aire en tanques hidroacumuladores.",
  "Inspección de sellos mecánicos, empaquetaduras y ausencia de goteo en ejes.",
  "Revisión de válvulas cheque, válvulas de corte, bridas y colectores.",
  "Control de vibración anormal, ruidos de cavitación y temperatura de carcasa.",
  "Verificación de ausencia de golpe de ariete en la red de impulsión.",
] as const;

const ELECTRICAL_CHECKLIST = [
  "Inspección del tablero de potencia, control y alternancia automática de bombas.",
  "Medición de corriente (amperaje) por fase frente a datos de placa del motor.",
  "Revisión de contactores, relés térmicos, guardamotores y borneras de conexión.",
  "Prueba de operación de flotadores eléctricos y protección contra trabajo en seco.",
  "Limpieza interna de tableros y verificación de señalización operativa.",
  "Informe técnico con estado del cuarto de bombas y recomendaciones priorizadas.",
] as const;

const DIAGNOSTIC_MATRIX = [
  {
    symptom: "Encendido y apagado continuo (ciclado corto)",
    cause: "Tanque hidroacumulador sin precarga de aire o membrana interna rota.",
    action:
      "Prueba de precarga, reemplazo de membrana si aplica y recalibración de presostato.",
  },
  {
    symptom: "Caída de presión en pisos superiores",
    cause: "Desgaste de impulsor, válvula cheque abierta o falla de alternancia.",
    action:
      "Diagnóstico hidráulico en línea, revisión de cheques y ajuste de presión de servicio.",
  },
  {
    symptom: "Goteo constante en la base o eje de la bomba",
    cause: "Sello mecánico deteriorado o desalineación por vibración prolongada.",
    action:
      "Sustitución de sello mecánico, revisión de rodamientos y prueba de estanqueidad.",
  },
  {
    symptom: "Disparos del breaker o recalentamiento del motor",
    cause: "Sobrecarga eléctrica, rodamientos desgastados o falla en contactor.",
    action:
      "Medición de amperaje por fase, intervención de tablero y mantenimiento electromecánico.",
  },
] as const;

export default function MantenimientoMotobombasBogotaPage() {
  const { serviceSchema, breadcrumbSchema, faqSchema } =
    buildPumpMaintenancePageSchemas();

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

      {/* Encabezado editorial de servicio + Ficha técnica hidráulica */}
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
            <span className="text-ig-abyss">
              Mantenimiento de motobombas en Bogotá
            </span>
          </nav>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
                Ingeniería hidráulica · Bogotá D.C. y Sabana
              </p>

              <h1 className="mt-4 text-balance font-heading text-4xl font-bold leading-[1.06] tracking-tight text-ig-abyss sm:text-5xl">
                Mantenimiento de motobombas y sistemas hidroneumáticos en Bogotá
              </h1>

              <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-ig-slate sm:text-lg">
                <strong className="font-semibold text-ig-abyss">
                  {BRAND.legalName} ({BRAND.commercialName})
                </strong>{" "}
                realiza mantenimiento preventivo, correctivo, diagnóstico de
                cuartos de bombas, reparación de fugas y montajes hidráulicos
                completos para edificios en propiedad horizontal, colegios,
                clínicas, hospitales, hoteles e industria en Bogotá D.C. y la
                Sabana.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#cotizar"
                  className="inline-flex items-center gap-2 rounded-md bg-ig-primary px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
                >
                  <span>Solicitar diagnóstico técnico</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <TrackedWhatsAppLink
                  location="service_page"
                  label="motobombas_whatsapp_tecnico"
                  className="inline-flex items-center gap-2 rounded-md border border-ig-mid/45 bg-white px-5 py-3.5 text-sm font-medium text-ig-abyss transition-colors hover:border-ig-abyss hover:bg-ig-mist"
                >
                  <MessageCircle
                    className="h-4 w-4 text-ig-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>WhatsApp técnico ({BRAND.phoneLocal})</span>
                </TrackedWhatsAppLink>

                <Link
                  href={ROUTES.tankWashingBogota}
                  className="inline-flex items-center gap-2 rounded-md border border-ig-mid/35 bg-ig-surface px-5 py-3.5 text-sm font-medium text-ig-abyss transition-colors hover:border-ig-primary"
                >
                  <Droplets className="h-4 w-4 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ver lavado de tanques</span>
                </Link>
              </div>
            </div>

            <aside className="rounded-md border border-ig-mid/35 bg-ig-abyss p-7 text-white sm:p-8 lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
                Especificación operativa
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
                    Línea técnica
                  </dt>
                  <dd className="text-right font-semibold text-ig-sky">
                    {BRAND.commercialName}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Modalidades
                  </dt>
                  <dd className="text-right font-medium text-white">
                    Preventivo · Correctivo · Montajes
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Respaldo sanitario
                  </dt>
                  <dd className="tabular-data text-right font-medium text-white">
                    Acta {BRAND.healthAuthorityAct}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Dirección técnica
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {BRAND.technicalDirector}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/70">
                    Teléfono Bogotá
                  </dt>
                  <dd className="tabular-data text-right font-semibold text-white">
                    {BRAND.phoneLocal}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 border-t border-ig-mid/25 pt-4 text-xs leading-relaxed text-white/75">
                Cobertura en {BRAND.areaServed.join(", ")}.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 01 / Modalidades de servicio hidráulico */}
      <section className="border-b border-ig-mid/25 bg-ig-mist py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
              01 / Alcance técnico
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss sm:text-4xl">
              Agua limpia con presión constante y equipos protegidos.
            </h2>
          </div>

          <div className="mt-12 grid divide-y divide-ig-mid/25 border-y border-ig-mid/25 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {PUMP_MODALITIES.map((item) => (
              <article
                key={item.code}
                className="flex flex-col py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="tabular-data text-xs font-semibold tracking-[0.16em] text-ig-primary">
                  {item.code}
                </p>
                <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-ig-abyss">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.1em] text-ig-slate">
                  {item.scope}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ig-slate">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / Lista de verificación en cuartos de bombas + fotografía editorial */}
      <section className="border-b border-ig-mid/25 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
                02 / Inspección en cuarto de bombas
              </p>
              <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss sm:text-4xl">
                Revisión electromecánica e hidráulica en 12 puntos de control.
              </h2>
              <p className="mt-5 max-w-[55ch] text-base leading-relaxed text-ig-slate">
                Cada visita preventiva documenta el comportamiento real de
                presión, consumo eléctrico y estanqueidad para extender la vida
                útil de motobombas y tanques hidroacumuladores.
              </p>

              <figure className="mt-8">
                <ParamoPhoto
                  src="/images/paramo/nacimiento-paramo.jpg"
                  alt="Nacimiento hídrico del altiplano cundiboyacense que inspira la continuidad y presión constante de Doctor Agua en Bogotá"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/3] rounded-md border border-ig-mid/25"
                />
                <figcaption className="mt-2.5 text-xs leading-relaxed text-ig-slate">
                  Flujo continuo y estable — Cuidamos el recorrido del agua
                  desde el tanque de almacenamiento hasta el último piso.
                </figcaption>
              </figure>
            </div>

            <div className="grid gap-8 lg:col-span-7 sm:grid-cols-2">
              <div className="rounded-md border border-ig-mid/30 bg-ig-surface p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ig-primary">
                  02.1 / Sistema hidráulico
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold text-ig-abyss">
                  Presión, sellos e hidroacumuladores
                </h3>
                <ul className="mt-5 space-y-3 border-t border-ig-mid/25 pt-5">
                  {HYDRAULIC_CHECKLIST.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ig-abyss/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-ig-primary"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md border border-ig-mid/30 bg-white p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ig-primary">
                  02.2 / Control y potencia
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold text-ig-abyss">
                  Tableros, alternancia y motores
                </h3>
                <ul className="mt-5 space-y-3 border-t border-ig-mid/25 pt-5">
                  {ELECTRICAL_CHECKLIST.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ig-abyss/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-ig-primary"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / Matriz de diagnóstico rápido de fallas */}
      <section className="border-b border-ig-mid/25 bg-ig-surface py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
              03 / Diagnóstico de fallas comunes
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss sm:text-4xl">
              Síntomas en la edificación y corrección técnica en sitio.
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-md border border-ig-mid/30 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ig-mid/25 bg-ig-mist text-xs font-semibold uppercase tracking-[0.12em] text-ig-abyss">
                  <th className="px-5 py-3.5">Síntoma observado</th>
                  <th className="px-5 py-3.5">Causa probable</th>
                  <th className="px-5 py-3.5">Intervención {BRAND.legalName}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ig-mid/20">
                {DIAGNOSTIC_MATRIX.map((row) => (
                  <tr key={row.symptom} className="align-top">
                    <td className="px-5 py-4 font-semibold text-ig-abyss">
                      {row.symptom}
                    </td>
                    <td className="px-5 py-4 text-ig-slate">{row.cause}</td>
                    <td className="px-5 py-4 font-medium text-ig-primary">
                      {row.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Enlace cruzado hacia lavado semestral de tanques */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-md border border-ig-mid/30 bg-white p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Wrench
                className="mt-0.5 h-5 w-5 shrink-0 text-ig-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <p className="font-heading text-sm font-bold text-ig-abyss">
                  Unifica el mantenimiento hidráulico con el lavado semestral de
                  tanques
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ig-slate">
                  Aprovecha una sola programación para cumplir el Decreto 1575
                  de 2007 y asegurar la operación estable de tu cuarto de
                  bombas.
                </p>
              </div>
            </div>
            <Link
              href={ROUTES.tankWashingBogota}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-ig-abyss bg-white px-4 py-2.5 text-xs font-semibold text-ig-abyss transition-colors hover:bg-ig-abyss hover:text-white"
            >
              <span>Ver lavado de tanques</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 04 / Preguntas frecuentes sobre motobombas e hidroneumáticos (GEO + FAQPage JSON-LD) */}
      <section className="border-b border-ig-mid/25 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
                04 / Guía técnica
              </p>
              <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss">
                Preguntas frecuentes sobre motobombas y cuartos de bombas.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ig-slate">
                Criterios técnicos para administradores de copropiedades y
                jefes de mantenimiento en Bogotá D.C. y la Sabana.
              </p>
            </div>

            <div className="divide-y divide-ig-mid/25 border-y border-ig-mid/25 lg:col-span-8">
              {PUMP_MAINTENANCE_FAQS.map((item, idx) => (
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

      {/* 05 / Cotización técnica con revisión de motobombas preseleccionada */}
      <section id="cotizar" className="bg-ig-mist py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
              05 / Cotización técnica
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ig-abyss sm:text-4xl">
              Agenda diagnóstico o mantenimiento de tu sistema hidroneumático.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ig-slate sm:text-base">
              Preparamos tu resumen técnico con revisión de motobombas activa
              para coordinar directamente con el {BRAND.technicalDirector} por
              WhatsApp.
            </p>
          </div>

          <div className="mt-10">
            <QuickQuoteForm defaultNeedsPumps />
          </div>
        </div>
      </section>
    </>
  );
}
