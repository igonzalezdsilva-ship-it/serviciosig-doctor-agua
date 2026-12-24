import Link from "next/link";
import { ArrowDown, ShieldCheck } from "lucide-react";
import { ParamoPhoto } from "@/components/ui/ParamoPhoto";
import { BRAND, ROUTES } from "@/lib/constants";
import { resolveParamoPhoto } from "@/lib/paramo-media";

export function Hero() {
  const mobileHeroSrc = resolveParamoPhoto(
    "/images/paramo/hero-mobile.jpg",
    "/images/paramo/agua-de-vida.jpg"
  );

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate -mt-20 flex min-h-[100svh] flex-col overflow-hidden bg-ig-abyss pt-20"
    >
      {/* Fotografías reales del páramo en colores naturales (WebP optimizado + fallback JPG) */}
      <ParamoPhoto
        src="/images/paramo/hero-paramo.jpg"
        webpSrc="/images/paramo/hero-paramo.webp"
        width={1600}
        height={721}
        alt="Páramo del altiplano cundiboyacense, fuente de agua potable protegida por Doctor Agua en Bogotá"
        priority
        fallbackTone="dark"
        quietFallback
        className="absolute inset-0 -z-20 hidden md:block"
        imgClassName="object-[center_58%]"
      />
      <ParamoPhoto
        src={mobileHeroSrc}
        webpSrc="/images/paramo/agua-de-vida.webp"
        width={960}
        height={2131}
        alt="Páramo del altiplano cundiboyacense, fuente de agua potable protegida por Doctor Agua en Bogotá"
        priority
        fallbackTone="dark"
        quietFallback
        className="absolute inset-0 -z-20 md:hidden"
        imgClassName="object-center"
      />

      {/* Velo direccional acotado solo al tercio izquierdo/superior para legibilidad sin opacar la laguna ni la montaña */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(8,38,58,0.82) 0%, rgba(8,38,58,0.62) 28%, rgba(8,38,58,0.22) 45%, rgba(8,38,58,0) 58%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,38,58,0.84) 0%, rgba(8,38,58,0.62) 38%, rgba(8,38,58,0.18) 62%, rgba(8,38,58,0) 76%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-24 pt-12 sm:px-8 md:pb-28 md:pt-16">
        <div className="hero-rise max-w-[36rem] [text-shadow:0_1px_16px_rgba(8,38,58,0.42)]">
          <p className="inline-flex items-start gap-2 rounded-sm border border-ig-sky/45 bg-ig-abyss/55 px-3 py-1.5 text-xs font-medium tracking-[0.04em] text-ig-mist backdrop-blur-sm">
            <ShieldCheck
              className="mt-px h-4 w-4 shrink-0 text-ig-sky"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>
              Concepto Sanitario Favorable · Secretaría de Salud de Bogotá{" "}
              <span className="tabular-data whitespace-nowrap text-ig-sky">
                (Acta {BRAND.healthAuthorityAct})
              </span>
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-heading text-[2.2rem] font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
          >
            El agua nace pura en la montaña. Garantizamos que llegue igual a cada
            grifo de tu edificación.
          </h1>

          <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-white/90 sm:text-lg">
            Protección sanitaria de tanques de agua potable y mantenimiento
            especializado de sistemas hidroneumáticos para propiedad horizontal,
            colegios, hospitales y hoteles en Bogotá.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#cotizar"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-ig-primary px-6 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-ig-abyss [text-shadow:none]"
            >
              <span>Solicitar Cotización Técnica</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <Link
              href={ROUTES.validate}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/55 bg-ig-abyss/40 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white hover:text-ig-abyss [text-shadow:none]"
            >
              <ShieldCheck
                className="h-4 w-4 text-ig-sky"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Validar Certificado</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden md:block">
        <p className="mx-auto max-w-7xl px-8 text-xs font-medium uppercase tracking-[0.16em] text-white/85 [text-shadow:0_1px_10px_rgba(8,38,58,0.75)]">
          Altiplano cundiboyacense · Origen hídrico protegido por {BRAND.legalName}
        </p>
      </div>
    </section>
  );
}
