import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedWhatsAppLink";
import { BRAND, ROUTES } from "@/lib/constants";

const PAGE_PATH = "/normativa/cuanto-cuesta-lavado-tanques-agua-bogota";
const PAGE_URL = `${BRAND.siteUrl}${PAGE_PATH}`;

export const metadata: Metadata = {
  title:
    "¿Cuánto cuesta el lavado y desinfección de tanques de agua potable en Bogotá? Guía 2026–2027",
  description:
    "Conoce qué factores determinan el valor del lavado y desinfección de tanques de agua potable en Bogotá para propiedad horizontal, colegios, hoteles, clínicas y empresas, y qué debe incluir una cotización certificada.",
  alternates: {
    canonical: PAGE_PATH,
  },
  keywords: [
    "cuánto cuesta lavar un tanque de agua en Bogotá",
    "precio lavado y desinfección de tanques de agua potable Bogotá",
    "cotización lavado de tanques propiedad horizontal Bogotá",
    "empresa con concepto sanitario Secretaría de Salud Bogotá",
    "mantenimiento de motobombas y sistemas hidroneumáticos en Bogotá",
  ],
  openGraph: {
    type: "article",
    locale: "es_CO",
    url: PAGE_URL,
    siteName: BRAND.napName,
    title:
      "¿Cuánto cuesta el lavado de tanques de agua potable en Bogotá? Guía de presupuesto 2026–2027",
    description:
      "Factores técnicos de cotización, qué exige la normativa y cómo comparar propuestas para conjuntos residenciales y empresas en Bogotá.",
    images: [
      {
        url: "/images/paramo/hero-paramo.webp",
        width: 1600,
        height: 721,
        alt: "Guía de presupuesto para lavado de tanques de agua potable en Bogotá — Doctor Agua",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "¿Cuánto cuesta lavar un tanque de agua en Bogotá? Guía B2B 2026–2027",
    description:
      "Variables técnicas que definen el precio y requisitos obligatorios de una cotización certificada.",
    images: ["/images/paramo/hero-paramo.webp"],
  },
};

const COST_FAQS = [
  {
    q: "¿De qué depende el valor del lavado de tanques en un conjunto o edificio en Bogotá?",
    a: "Principalmente de la capacidad total en metros cúbicos (m³), la cantidad de compartimentos o tanques (aéreos, subterráneos o de membrana PVC), las condiciones de acceso en espacio confinado y si se incluye revisión preventiva del cuarto de bombas e hidroneumático.",
  },
  {
    q: "¿Qué debe incluir obligatoriamente una cotización seria de lavado de tanques?",
    a: "Personal certificado en espacios confinados y trabajo en alturas (si aplica), vaciado y lavado mecánico, desinfección controlada con hipoclorito, medición de cloro residual y pH, informe fotográfico, diagnóstico estructural, Concepto Sanitario Favorable vigente (Acta SQ07C-006270 en Doctor Agua) y certificado verificable por código QR.",
  },
  {
    q: "¿Conviene combinar el lavado de tanques con el mantenimiento de motobombas?",
    a: "Sí. Realizar ambos servicios en una sola programación optimiza costos operativos, reduce cortes de agua para residentes o usuarios y protege la presión y continuidad del suministro hidráulico.",
  },
];

const FACTORS = [
  {
    title: "1. Capacidad total de almacenamiento (m³) y número de tanques",
    desc: "No es igual intervenir un tanque aéreo de 5 m³ que una batería subterránea bicompartimentada de 80 m³ en un conjunto residencial o clínica. La capacidad define tiempo de vaciado, dosificación de desinfectante y horas-hombre.",
  },
  {
    title: "2. Ubicación y tipo constructivo (aéreo, subterráneo o membrana PVC)",
    desc: "Los tanques elevados requieren protocolos de trabajo seguro en alturas; los subterráneos exigen control de atmósferas y rescate en espacios confinados; los de membrana PVC demandan cepillado técnico especializado para no dañar el recubrimiento.",
  },
  {
    title: "3. Estado de sedimentación y necesidad de diagnóstico estructural",
    desc: "Cuando un tanque supera los 6 meses sin mantenimiento acumula lodos y biopelícula densa. Incluir diagnóstico estructural permite detectar a tiempo fisuras, válvulas de flotador desgastadas o filtraciones antes de que generen sobrecostos.",
  },
  {
    title: "4. Revisión preventiva de motobombas y sistemas hidroneumáticos",
    desc: "Integrar el mantenimiento del cuarto de bombas (sellos mecánicos, tableros de alternancia, presostatos y precarga de hidroacumuladores) ahorra desplazamientos y evita fallas inesperadas de bombeo.",
  },
];

export default function CuantoCuestaLavadoTanquesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}#article`,
        headline:
          "¿Cuánto cuesta el lavado y desinfección de tanques de agua potable en Bogotá? Guía de presupuesto B2B 2026–2027",
        description:
          "Guía para administradores y jefes de mantenimiento en Bogotá sobre los factores de precio y los entregables obligatorios de una cotización de lavado de tanques certificada.",
        inLanguage: "es-CO",
        datePublished: "2026-12-24",
        dateModified: "2026-12-24",
        image: `${BRAND.siteUrl}/images/paramo/hero-paramo.webp`,
        mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
        author: { "@id": `${BRAND.siteUrl}/#organization` },
        publisher: { "@id": `${BRAND.siteUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${BRAND.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Guía Normativa", item: `${BRAND.siteUrl}${ROUTES.normativa}` },
          { "@type": "ListItem", position: 3, name: "Guía de Presupuesto en Bogotá", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: COST_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <div className="bg-ig-surface py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="mx-auto max-w-4xl px-5 sm:px-8">
        <nav aria-label="Ruta de navegación" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-ig-slate">
          <Link href={ROUTES.home} className="hover:text-ig-abyss">Inicio</Link>
          <span aria-hidden="true">/</span>
          <Link href={ROUTES.normativa} className="hover:text-ig-abyss">Guía Normativa</Link>
          <span aria-hidden="true">/</span>
          <span className="text-ig-abyss">Guía de Presupuesto</span>
        </nav>

        <header className="rounded-md border border-ig-mid/30 bg-white p-7 sm:p-11">
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-ig-mid/35 bg-ig-mist px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-ig-primary">
            <Calculator className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            Presupuesto B2B y Propiedad Horizontal · Bogotá D.C.
          </span>

          <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-ig-abyss sm:text-4xl">
            ¿Cuánto cuesta el lavado y desinfección de tanques de agua potable
            en Bogotá? Guía para Administradores (2026–2027)
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ig-slate sm:text-lg">
            Al comparar cotizaciones en consejo de administración o compras, el
            precio por sí solo puede resultar engañoso si un proveedor omite el{" "}
            <strong className="font-semibold text-ig-abyss">
              Concepto Sanitario Favorable de la Secretaría de Salud de Bogotá
            </strong>{" "}
            o los protocolos de espacio confinado. Aquí explicamos exactamente
            cómo se calcula un presupuesto técnico transparente y qué debe
            incluir.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ig-mid/25 pt-5 text-xs text-ig-slate">
            <span className="inline-flex items-center gap-1.5 font-medium text-ig-abyss">
              <ShieldCheck className="h-4 w-4 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
              {BRAND.napName} · Acta {BRAND.healthAuthorityAct} · Tel: {BRAND.phoneLocal}
            </span>
          </div>
        </header>

        <div className="mt-10 space-y-10 rounded-md border border-ig-mid/30 bg-white p-7 sm:p-11">
          <section aria-labelledby="factores-precio">
            <h2 id="factores-precio" className="font-heading text-2xl font-bold tracking-tight text-ig-abyss">
              4 factores técnicos que determinan el valor del servicio
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {FACTORS.map((f) => (
                <div
                  key={f.title}
                  className="rounded-sm border border-ig-mid/25 bg-ig-surface p-5"
                >
                  <h3 className="font-heading text-base font-bold text-ig-abyss">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ig-slate">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="que-debe-incluir" className="border-t border-ig-mid/25 pt-9">
            <h2 id="que-debe-incluir" className="font-heading text-2xl font-bold tracking-tight text-ig-abyss">
              Lo que SIEMPRE incluye una cotización certificada de {BRAND.commercialName}
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ig-slate sm:text-base">
              {[
                `Respaldo de empresa con Concepto Sanitario Favorable vigente (Acta ${BRAND.healthAuthorityAct}, Secretaría Distrital de Salud de Bogotá).`,
                "Personal capacitado con seguridad social al día y protocolos de trabajo seguro en espacios confinados y alturas.",
                "Lavado mecánico, cepillado técnico, desinfección dosificada con hipoclorito de sodio y enjuague controlado.",
                "Medición verificada de cloro residual libre y pH conforme a la Resolución 2115 de 2007.",
                "Informe técnico con registro fotográfico antes/después y diagnóstico estructural del tanque.",
                "Certificado de lavado de tanques en PDF con código QR verificable 24/7 en serviciosig.co/validar.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-ig-primary" strokeWidth={2} aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="preguntas-costos" className="border-t border-ig-mid/25 pt-9">
            <h2 id="preguntas-costos" className="font-heading text-2xl font-bold tracking-tight text-ig-abyss">
              Preguntas frecuentes sobre presupuestos
            </h2>
            <div className="mt-5 space-y-4">
              {COST_FAQS.map((faq) => (
                <div key={faq.q} className="rounded-sm border border-ig-mid/25 p-5">
                  <h3 className="font-heading text-base font-semibold text-ig-abyss">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ig-slate">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Enlaces relacionados" className="flex flex-wrap gap-3 border-t border-ig-mid/25 pt-7 text-xs font-medium">
            <Link href={ROUTES.normativa} className="rounded-sm border border-ig-mid/35 bg-ig-mist px-3.5 py-2 text-ig-abyss hover:border-ig-primary">
              ← Guía Normativa 2026–2027
            </Link>
            <Link href={ROUTES.normativaChecklist} className="rounded-sm border border-ig-mid/35 bg-ig-surface px-3.5 py-2 text-ig-abyss hover:border-ig-primary">
              Checklist Secretaría de Salud →
            </Link>
            <Link href={ROUTES.pumpMaintenanceBogota} className="inline-flex items-center gap-1.5 rounded-sm border border-ig-mid/35 bg-ig-surface px-3.5 py-2 text-ig-abyss hover:border-ig-primary">
              <Wrench className="h-3.5 w-3.5 text-ig-primary" aria-hidden="true" />
              Mantenimiento de motobombas
            </Link>
          </section>

          <section className="rounded-md bg-ig-abyss p-7 text-white sm:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
              Cotización rápida en minutos · Bogotá D.C.
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white">
              Obtén una propuesta exacta para tu edificio, conjunto o empresa
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              Con solo 4 datos (tipo de edificación, cantidad de tanques,
              capacidad aproximada en m³ y si requieres revisión de motobombas)
              preparamos tu cotización técnica formal.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ROUTES.quoteAnchor}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ig-primary px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ig-abyss"
              >
                <span>Usar el cotizador rápido</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <TrackedWhatsAppLink
                location="normativa"
                label="cta_costos_whatsapp"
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
