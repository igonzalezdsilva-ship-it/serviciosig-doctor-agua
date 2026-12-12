import {
  Building2,
  Factory,
  GraduationCap,
  Hospital,
  Hotel,
  MapPin,
} from "lucide-react";
import { ParamoPhoto } from "@/components/ui/ParamoPhoto";
import { BRAND } from "@/lib/constants";
import { resolveParamoPhoto } from "@/lib/paramo-media";

const SECTORS = [
  {
    code: "01",
    icon: Building2,
    name: "Propiedad horizontal",
    scope: "Edificios y conjuntos residenciales",
    detail: "Programación coordinada con la administración y aviso previo a residentes.",
  },
  {
    code: "02",
    icon: GraduationCap,
    name: "Instituciones educativas",
    scope: "Colegios, jardines y universidades",
    detail: "Ejecución en recesos académicos o fines de semana sin afectar jornadas.",
  },
  {
    code: "03",
    icon: Hospital,
    name: "Clínicas y hospitales",
    scope: "IPS, consultorios y laboratorios",
    detail: "Soportes completos de cloro residual y acta sanitaria para habilitación.",
  },
  {
    code: "04",
    icon: Hotel,
    name: "Hoteles",
    scope: "Hoteles y alojamientos urbanos",
    detail: "Intervenciones técnicas por ventanas horarias sin afectar huéspedes.",
  },
  {
    code: "05",
    icon: Factory,
    name: "Industria",
    scope: "Plantas, bodegas y comercio",
    detail: "Protección de tanques de agua potable para personal, procesos y casinos.",
  },
] as const;

export function SectorsCoverage() {
  const coverageBgSrc = resolveParamoPhoto(
    "/images/paramo/cobertura-altiplano.jpg",
    "/images/paramo/hero-paramo.jpg"
  );

  return (
    <section
      id="sectores"
      aria-labelledby="sectores-title"
      className="border-b border-ig-mid/25 bg-ig-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
              03 / Sectores y cobertura
            </p>
            <h2
              id="sectores-title"
              className="mt-3 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-ig-abyss sm:text-[2.75rem]"
            >
              Sectores que protegemos
            </h2>
          </div>
          <p className="max-w-[52ch] text-base leading-relaxed text-ig-slate lg:col-span-5">
            Cada edificación opera bajo horarios, auditorías y volúmenes de
            almacenamiento distintos. Adaptamos la intervención técnica a cada
            protocolo.
          </p>
        </div>

        {/* Grilla editorial de 5 columnas con filetes de 1px */}
        <ul className="mt-14 grid divide-y divide-ig-mid/25 rounded-md border border-ig-mid/25 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {SECTORS.map(({ code, icon: Icon, name, scope, detail }) => (
            <li
              key={name}
              className="flex flex-col p-6 sm:border-b sm:border-ig-mid/25 lg:border-b-0"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="tabular-data text-xs font-medium tracking-[0.16em] text-ig-primary">
                  {code}
                </span>
                <Icon
                  className="h-5 w-5 text-ig-abyss"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold leading-snug text-ig-abyss">
                {name}
              </h3>
              <p className="mt-1 text-xs font-medium text-ig-primary">{scope}</p>
              <p className="mt-3 text-sm leading-relaxed text-ig-slate">{detail}</p>
            </li>
          ))}
        </ul>

        {/* Banner panorámico de cobertura con colores naturales */}
        <div className="relative isolate mt-16 overflow-hidden rounded-md border border-ig-mid/25 bg-ig-abyss">
          <ParamoPhoto
            src={coverageBgSrc}
            alt="Panorámica del altiplano cundiboyacense y la Sabana de Bogotá, zona de cobertura de Servicios IG SAS - Doctor Agua"
            fallbackTone="dark"
            quietFallback
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="absolute inset-0 -z-20"
            imgClassName="object-[center_52%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,38,58,0.88) 0%, rgba(8,38,58,0.68) 42%, rgba(8,38,58,0.12) 72%, rgba(8,38,58,0) 100%)",
            }}
          />

          <div className="flex min-h-[19rem] flex-col justify-center px-7 py-12 sm:px-12 lg:min-h-[22rem]">
            <div className="max-w-xl [text-shadow:0_1px_14px_rgba(8,38,58,0.45)]">
              <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
                <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Cobertura regional</span>
              </p>
              <h3 className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Bogotá D.C. y municipios de la Sabana y el altiplano.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-white/90">
                Operamos en {BRAND.areaServed.join(", ")}. Programación
                coordinada para minimizar la interrupción del servicio de agua.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
