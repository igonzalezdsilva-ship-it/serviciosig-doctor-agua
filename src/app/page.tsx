import { AguaDeVida } from "@/components/home/AguaDeVida";
import { Hero } from "@/components/home/Hero";
import { NormativeFaqSection } from "@/components/home/NormativeFaqSection";
import { NormativeStrip } from "@/components/home/NormativeStrip";
import { QuickQuoteForm } from "@/components/home/QuickQuoteForm";
import { SectorsCoverage } from "@/components/home/SectorsCoverage";
import { ServicesEcosystem } from "@/components/home/ServicesEcosystem";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NormativeStrip />
      <AguaDeVida />
      <ServicesEcosystem />
      <SectorsCoverage />
      <NormativeFaqSection />

      <section
        id="cotizar"
        aria-labelledby="cotizar-title"
        className="bg-ig-mist"
      >
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
              05 / Cotización técnica
            </p>
            <h2
              id="cotizar-title"
              className="mt-3 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-ig-abyss sm:text-[2.75rem]"
            >
              Cotizador rápido
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ig-slate sm:text-lg">
              Cuatro datos técnicos bastan para preparar tu propuesta. El
              resumen llega directo por WhatsApp al ingeniero responsable.
            </p>
          </div>

          <div className="mt-12">
            <QuickQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
