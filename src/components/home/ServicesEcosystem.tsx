import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Droplets, Gauge } from "lucide-react";
import { ParamoPhoto } from "@/components/ui/ParamoPhoto";
import { ROUTES } from "@/lib/constants";
import { resolveParamoPhoto } from "@/lib/paramo-media";

const TANK_SCOPE = [
  "Lavado mecánico de paredes, piso y accesorios",
  "Desinfección controlada con hipoclorito de sodio",
  "Medición de cloro residual al finalizar",
  "Informe técnico fotográfico antes y después",
  "Certificado válido por 6 meses, verificable por QR",
];

const TANK_TYPES = ["Subterráneos", "Elevados", "Membrana PVC"];

const PUMP_SCOPE = [
  "Mantenimiento preventivo y correctivo de motobombas",
  "Diagnóstico integral de cuartos de bombas",
  "Calibración de presión, presostatos y tanques hidroacumuladores",
  "Reparación de fugas y montajes hidráulicos completos",
];

export function ServicesEcosystem() {
  const servicesBgSrc = resolveParamoPhoto(
    "/images/paramo/servicios-fondo.jpg",
    "/images/paramo/nacimiento-paramo.jpg"
  );

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-title"
      className="relative isolate overflow-hidden border-b border-ig-mid/25 bg-ig-abyss"
    >
      <ParamoPhoto
        src={servicesBgSrc}
        alt="Paisaje hídrico del páramo andino que inspira los servicios de lavado de tanques y mantenimiento de motobombas de Doctor Agua en Bogotá"
        fallbackTone="dark"
        quietFallback
        sizes="100vw"
        className="absolute inset-0 -z-20"
        imgClassName="object-[center_35%]"
      />
      {/* Degradado técnico ligero que conserva visible la montaña superior y protege la lectura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,38,58,0.68) 0%, rgba(8,38,58,0.48) 42%, rgba(8,38,58,0.72) 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="max-w-2xl [text-shadow:0_1px_14px_rgba(8,38,58,0.45)]">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
            02 / Servicios
          </p>
          <h2
            id="servicios-title"
            className="mt-3 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-[2.75rem]"
          >
            Un solo equipo técnico para el tanque y para la presión.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg">
            Almacenamiento inocuo y bombeo calibrado en una sola programación,
            reduciendo tiempos de suspensión del suministro en tu edificación.
          </p>
        </div>

        {/* Matriz editorial de 12 columnas dividida por filete fino de 1px */}
        <div className="mt-14 grid divide-y divide-ig-mid/25 rounded-md border border-ig-mid/30 bg-white lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* 02.1 Servicio estrella */}
          <article className="flex flex-col p-7 sm:p-10 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-ig-mid/25 pb-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
                02.1 / Servicio estrella
              </p>
              <Droplets
                className="h-5 w-5 text-ig-primary"
                strokeWidth={1.65}
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-6 font-heading text-2xl font-bold leading-tight tracking-tight text-ig-abyss sm:text-[1.875rem]">
              Lavado y desinfección de tanques de agua potable
            </h3>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tipos de tanque atendidos">
              {TANK_TYPES.map((type) => (
                <li
                  key={type}
                  className="rounded-sm border border-ig-mid/35 bg-ig-surface px-2.5 py-1 text-xs font-medium text-ig-abyss"
                >
                  {type}
                </li>
              ))}
            </ul>

            <ul className="mt-7 grid gap-x-8 gap-y-3 border-t border-ig-mid/25 pt-7 sm:grid-cols-2">
              {TANK_SCOPE.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ig-abyss/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-ig-primary"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-9">
              <Link
                href="#cotizar"
                className="inline-flex items-center gap-2 rounded-md bg-ig-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
              >
                <span>Cotizar lavado de tanques</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href={ROUTES.tankWashingBogota}
                className="inline-flex items-center gap-1.5 rounded-md border border-ig-mid/45 bg-white px-4 py-3 text-sm font-medium text-ig-abyss transition-colors hover:border-ig-abyss hover:bg-ig-mist"
              >
                <span>Ver protocolo y normativa</span>
                <ArrowUpRight className="h-4 w-4 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* 02.2 Servicio complementario */}
          <article className="flex flex-col bg-ig-surface p-7 sm:p-10 lg:col-span-5">
            <div className="flex items-center justify-between gap-4 border-b border-ig-mid/25 pb-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-slate">
                02.2 / Servicio complementario
              </p>
              <Gauge
                className="h-5 w-5 text-ig-primary"
                strokeWidth={1.65}
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-6 font-heading text-2xl font-bold leading-tight tracking-tight text-ig-abyss">
              Sistemas hidroneumáticos y motobombas
            </h3>

            <p className="mt-4 font-heading text-base font-semibold text-ig-primary">
              Agua limpia con presión constante y equipos protegidos.
            </p>

            <ul className="mt-7 space-y-3 border-t border-ig-mid/25 pt-7">
              {PUMP_SCOPE.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ig-abyss/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-ig-primary"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-9">
              <Link
                href="#cotizar"
                className="inline-flex items-center gap-2 rounded-md border border-ig-abyss bg-white px-5 py-3 text-sm font-medium text-ig-abyss transition-colors hover:bg-ig-abyss hover:text-white"
              >
                <span>Cotizar mantenimiento</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href={ROUTES.pumpMaintenanceBogota}
                className="inline-flex items-center gap-1.5 rounded-md border border-ig-mid/40 bg-white px-4 py-3 text-sm font-medium text-ig-abyss transition-colors hover:border-ig-primary hover:text-ig-primary"
              >
                <span>Ver alcance técnico</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
