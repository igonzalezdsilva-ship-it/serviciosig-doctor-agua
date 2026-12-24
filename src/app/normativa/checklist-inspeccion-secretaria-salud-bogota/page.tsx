import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedWhatsAppLink";
import { BRAND, ROUTES } from "@/lib/constants";

const PAGE_PATH = "/normativa/checklist-inspeccion-secretaria-salud-bogota";
const PAGE_URL = `${BRAND.siteUrl}${PAGE_PATH}`;

export const metadata: Metadata = {
  title:
    "Checklist de Inspección de la Secretaría de Salud de Bogotá para Tanques de Agua Potable (2026–2027)",
  description:
    "Lista de verificación práctica para administradores de propiedad horizontal, colegios, hoteles, clínicas y empresas ante visitas de la Secretaría Distrital de Salud de Bogotá (Decreto 1575/2007, Res. 2190/1991 y Res. 2115/2007).",
  alternates: {
    canonical: PAGE_PATH,
  },
  keywords: [
    "inspección Secretaría de Salud Bogotá tanques de agua",
    "requisitos lavado de tanques propiedad horizontal Bogotá",
    "concepto sanitario favorable Acta SQ07C-006270",
    "checklist tanques de agua potable Bogotá",
    "certificado de lavado de tanques con validación QR",
  ],
  openGraph: {
    type: "article",
    locale: "es_CO",
    url: PAGE_URL,
    siteName: BRAND.napName,
    title:
      "Checklist 2026–2027: Inspección de la Secretaría de Salud de Bogotá para Tanques de Agua Potable",
    description:
      "Prepara tu conjunto residencial, colegio, hotel, clínica o empresa para aprobar sin hallazgos la visita sanitaria de tanques de agua potable en Bogotá.",
    images: [
      {
        url: "/images/paramo/hero-paramo.webp",
        width: 1600,
        height: 721,
        alt: "Checklist de inspección sanitaria de tanques de agua potable en Bogotá — Doctor Agua",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Checklist Inspección Secretaría de Salud Bogotá | Tanques de Agua Potable",
    description:
      "Los 8 puntos clave que revisan los inspectores sanitarios en edificaciones de Bogotá.",
    images: ["/images/paramo/hero-paramo.webp"],
  },
};

const CHECKLIST_FAQS = [
  {
    q: "¿Qué documentos pide la Secretaría Distrital de Salud de Bogotá en una inspección de tanques?",
    a: "Solicita el certificado vigente de lavado y desinfección (con fecha menor a 6 meses), el Concepto Sanitario Favorable vigente de la empresa que ejecutó el servicio, el registro de parámetros de agua potable (cloro residual libre y pH según Resolución 2115 de 2007) y la evidencia técnica del estado físico del tanque.",
  },
  {
    q: "¿Sirve un certificado de una empresa sin Concepto Sanitario Favorable?",
    a: "No. Según la Resolución 2190 de 1991, el lavado y desinfección en Bogotá debe ser realizado por una empresa con Concepto Sanitario Favorable vigente expedido por la Secretaría Distrital de Salud, como SERVICIOS IG S.A.S. — Doctor Agua (Acta SQ07C-006270).",
  },
  {
    q: "¿Cómo verifica un inspector la autenticidad de un certificado de Doctor Agua?",
    a: "Escaneando el código QR impreso en el certificado PDF o ingresando el código en https://serviciosig.co/validar, donde se valida en tiempo real la vigencia semestral, los parámetros medidos y el hash SHA-256.",
  },
];

const CHECKLIST_ITEMS = [
  {
    title: "Certificado de lavado y desinfección vigente (< 6 meses)",
    detail:
      "El Decreto 1575 de 2007 y la Resolución 2190 de 1991 exigen lavado y desinfección semestral. Programa la renovación en el mes 5 para no quedar descubierto.",
  },
  {
    title: "Concepto Sanitario Favorable vigente de la empresa contratista",
    detail:
      "Adjunta en tu carpeta sanitaria la copia del concepto sanitario vigente emitido por la Secretaría Distrital de Salud de Bogotá (en Doctor Agua: Acta SQ07C-006270).",
  },
  {
    title: "Validación verificable por código QR y trazabilidad",
    detail:
      "Contar con un certificado verificable en línea en serviciosig.co/validar agiliza la revisión ante inspectores, consejos de administración y auditorías internas.",
  },
  {
    title: "Medición de cloro residual libre y pH (Resolución 2115 de 2007)",
    detail:
      "El acta técnica debe reportar los valores medidos tras el lavado y llenado (cloro residual libre entre 0.3 y 2.0 mg/L; pH entre 6.5 y 9.0).",
  },
  {
    title: "Informe fotográfico antes, durante y después del servicio",
    detail:
      "Documenta la remoción de sedimentos, el estado de las paredes internas y la limpieza final del tanque aéreo, subterráneo o de membrana PVC.",
  },
  {
    title: "Hermeticidad de tapas, empaques y mallas de ventilación",
    detail:
      "Las tapas deben cerrar herméticamente con candado o seguro para impedir el ingreso de agua lluvia, polvo, insectos o roedores.",
  },
  {
    title: "Integridad estructural e impermeabilización interna",
    detail:
      "Verifica ausencia de fisuras, desprendimiento de recubrimientos, filtraciones o corrosión en escaleras y accesorios internos.",
  },
  {
    title: "Soporte de mantenimiento del cuarto de bombas e hidroneumático",
    detail:
      "Mantener al día las motobombas, tanques hidroacumuladores y tableros eléctricos asegura presión constante y evita estancamientos de agua en la red.",
  },
];

export default function ChecklistInspeccionPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}#article`,
        headline:
          "Checklist 2026–2027: Inspección de la Secretaría Distrital de Salud para Tanques de Agua Potable en Bogotá",
        description:
          "Lista de verificación de 8 puntos para que administradores de conjuntos, colegios, hoteles, clínicas y empresas aprueben la inspección sanitaria de tanques de agua potable en Bogotá.",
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
          { "@type": "ListItem", position: 3, name: "Checklist Inspección Secretaría de Salud", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: CHECKLIST_FAQS.map((item) => ({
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
          <span className="text-ig-abyss">Checklist Secretaría de Salud</span>
        </nav>

        <header className="rounded-md border border-ig-mid/30 bg-white p-7 sm:p-11">
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-ig-mid/35 bg-ig-mist px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-ig-primary">
            <ClipboardCheck className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            Checklist de Auditoría Sanitaria · Bogotá D.C.
          </span>

          <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-ig-abyss sm:text-4xl">
            Checklist de Inspección de la Secretaría de Salud de Bogotá para
            Tanques de Agua Potable (2026–2027)
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ig-slate sm:text-lg">
            Una visita sanitaria de la{" "}
            <strong className="font-semibold text-ig-abyss">
              Secretaría Distrital de Salud de Bogotá
            </strong>{" "}
            puede llegar en cualquier momento a conjuntos residenciales,
            edificios, colegios, hoteles, clínicas o industrias. Usa este
            checklist de 8 puntos para confirmar que tu carpeta sanitaria y tus
            tanques de reserva están 100% conformes.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ig-mid/25 pt-5 text-xs text-ig-slate">
            <span className="inline-flex items-center gap-1.5 font-medium text-ig-abyss">
              <ShieldCheck className="h-4 w-4 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
              Empresa habilitada · Concepto Sanitario Favorable Acta {BRAND.healthAuthorityAct}
            </span>
          </div>
        </header>

        <div className="mt-10 space-y-10 rounded-md border border-ig-mid/30 bg-white p-7 sm:p-11">
          <section aria-labelledby="ocho-puntos">
            <h2 id="ocho-puntos" className="font-heading text-2xl font-bold tracking-tight text-ig-abyss">
              Los 8 puntos clave que revisa el inspector sanitario
            </h2>

            <ol className="mt-6 space-y-4">
              {CHECKLIST_ITEMS.map((item, idx) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-sm border border-ig-mid/25 bg-ig-surface p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-ig-primary"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-base font-bold text-ig-abyss">
                      {idx + 1}. {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ig-slate">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="preguntas-checklist" className="border-t border-ig-mid/25 pt-9">
            <h2 id="preguntas-checklist" className="font-heading text-2xl font-bold tracking-tight text-ig-abyss">
              Preguntas frecuentes ante visitas sanitarias
            </h2>
            <div className="mt-5 space-y-4">
              {CHECKLIST_FAQS.map((faq) => (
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
              ← Volver a la Guía Normativa 2026–2027
            </Link>
            <Link href={ROUTES.normativaCostos} className="rounded-sm border border-ig-mid/35 bg-ig-surface px-3.5 py-2 text-ig-abyss hover:border-ig-primary">
              ¿Cuánto cuesta lavar un tanque en Bogotá? →
            </Link>
            <Link href={ROUTES.validate} className="inline-flex items-center gap-1.5 rounded-sm border border-ig-mid/35 bg-ig-surface px-3.5 py-2 text-ig-abyss hover:border-ig-primary">
              <QrCode className="h-3.5 w-3.5 text-ig-primary" aria-hidden="true" />
              Portal de validación QR
            </Link>
          </section>

          <section className="rounded-md bg-ig-abyss p-7 text-white sm:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
              Respaldo sanitario inmediato · Acta {BRAND.healthAuthorityAct}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white">
              ¿Tu certificado está próximo a vencer o tienes inspección programada?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              Programamos el lavado y desinfección de tus tanques en Bogotá con
              entrega rápida de certificado sanitario verificable por QR y copia
              de nuestro Concepto Sanitario Favorable vigente.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ROUTES.quoteAnchor}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ig-primary px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ig-abyss"
              >
                <span>Cotizar lavado de tanques</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <TrackedWhatsAppLink
                location="normativa"
                label="cta_checklist_whatsapp"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-ig-abyss"
              >
                <MessageCircle className="h-4 w-4 text-ig-sky" strokeWidth={1.75} aria-hidden="true" />
                <span>Hablar por WhatsApp ({BRAND.phoneLocal})</span>
              </TrackedWhatsAppLink>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
