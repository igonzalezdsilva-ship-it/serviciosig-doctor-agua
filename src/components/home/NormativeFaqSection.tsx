import Link from "next/link";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { BRAND, ROUTES } from "@/lib/constants";
import { NORMATIVE_FAQS } from "@/lib/faq-data";
import { buildFaqPageSchema } from "@/lib/seo-schema";

export function NormativeFaqSection() {
  const faqSchema = buildFaqPageSchema();

  return (
    <section
      id="guia-normativa"
      aria-labelledby="guia-normativa-title"
      className="border-b border-ig-mid/25 bg-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-32">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
            04 / Normativa
          </p>

          <h2
            id="guia-normativa-title"
            className="mt-3 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-ig-abyss sm:text-[2.6rem]"
          >
            Guía normativa y técnica
          </h2>

          <p className="mt-5 text-base leading-relaxed text-ig-slate">
            Respuestas directas sobre obligaciones sanitarias en Bogotá,
            verificación de empresas habilitadas y mantenimiento de cuartos de
            bombas.
          </p>

          <div className="mt-8 rounded-md border border-ig-mid/25 bg-ig-mist p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-ig-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div className="text-xs leading-relaxed text-ig-slate">
                <p className="font-heading text-sm font-semibold text-ig-abyss">
                  Respaldo oficial verificable
                </p>
                <p className="mt-1">
                  {BRAND.napName} cuenta con Concepto Sanitario Favorable{" "}
                  <strong className="font-semibold text-ig-abyss">
                    Acta {BRAND.healthAuthorityAct}
                  </strong>{" "}
                  ({BRAND.healthAuthorityIssuer}, {BRAND.healthAuthorityDateLabel}).
                </p>
                <div className="mt-3 flex flex-col gap-1.5">
                  <Link
                    href={ROUTES.validate}
                    className="inline-flex font-medium text-ig-primary underline hover:text-ig-abyss"
                  >
                    Validar un certificado por código QR
                  </Link>
                  <Link
                    href={ROUTES.normativa}
                    className="inline-flex font-medium text-ig-primary underline hover:text-ig-abyss"
                  >
                    Leer Guía Normativa 2026–2027 completa
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lista editorial con filetes de 1px */}
        <div className="divide-y divide-ig-mid/25 border-b border-t border-ig-mid/25 lg:col-span-8">
          {NORMATIVE_FAQS.map((item, index) => (
            <article key={item.id} id={item.id} className="bg-white">
              <details className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-6 text-left marker:hidden [&::-webkit-details-marker]:hidden">
                  <div className="flex items-start gap-4">
                    <span className="tabular-data mt-0.5 text-xs font-medium tracking-[0.14em] text-ig-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-heading text-base font-semibold leading-snug text-ig-abyss sm:text-lg">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-ig-primary transition-transform duration-200 group-open:rotate-180"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>

                <div className="pb-6 pl-8 pr-6">
                  <p className="max-w-[65ch] text-sm leading-relaxed text-ig-slate sm:text-base">
                    {item.answer}
                  </p>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-ig-primary">
                    {item.normativeTag}
                  </p>
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
