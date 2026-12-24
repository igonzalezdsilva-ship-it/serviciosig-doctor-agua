import { ParamoPhoto } from "@/components/ui/ParamoPhoto";
import { BRAND } from "@/lib/constants";

export function AguaDeVida() {
  return (
    <section
      id="proposito"
      aria-labelledby="agua-de-vida-title"
      className="border-b border-ig-mid/25 bg-white"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-32">
        {/* Narrativa alineada a la izquierda */}
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
            01 / Propósito
          </p>

          <h2
            id="agua-de-vida-title"
            className="mt-3 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-ig-abyss sm:text-[2.75rem]"
          >
            Agua de vida
          </h2>

          <p className="mt-6 font-heading text-xl font-semibold leading-snug tracking-tight text-ig-abyss">
            Bogotá bebe agua que nace en los páramos del altiplano. Cuidarla no
            termina en la montaña.
          </p>

          <div className="mt-6 max-w-[65ch] space-y-4 text-base leading-relaxed text-ig-slate">
            <p>
              Los frailejones y las turberas del altiplano cundiboyacense capturan
              la niebla y la entregan, gota a gota, a las lagunas y quebradas que
              abastecen a la ciudad. Es un agua que recorre kilómetros de montaña,
              plantas de tratamiento y redes hasta llegar a cada edificación.
            </p>
            <p>
              El último tramo de ese viaje es el más vulnerable: el tanque de
              almacenamiento. Sedimentos, biopelícula y una presión inestable
              pueden comprometer en semanas lo que el ecosistema de alta montaña
              tardó años en depurar.
            </p>
            <p>
              {BRAND.legalName}, a través de su línea especializada{" "}
              {BRAND.commercialName}, cierra ese ciclo sanitario para que el agua
              llegue segura al grifo de residentes, estudiantes, pacientes y
              huéspedes.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ig-mid/25 pt-8">
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-ig-slate">
                Ciclo reglamentario
              </dt>
              <dd className="tabular-data mt-1.5 font-heading text-base font-semibold text-ig-abyss">
                Cada {BRAND.validityMonths} meses
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-ig-slate">
                Cadena hídrica
              </dt>
              <dd className="mt-1.5 font-heading text-base font-semibold text-ig-abyss">
                Páramo · Tanque · Grifo
              </dd>
            </div>
          </dl>
        </div>

        {/* Composición editorial limpia con fotografías reales sin filtros */}
        <div className="min-w-0 lg:col-span-7 lg:pl-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:gap-5">
            <figure className="col-span-12 min-w-0 sm:col-span-7">
              <ParamoPhoto
                src="/images/paramo/agua-de-vida.jpg"
                webpSrc="/images/paramo/agua-de-vida.webp"
                width={960}
                height={2131}
                alt="Agua pura corriendo entre musgos y frailejones del páramo cundiboyacense, fuente de vida protegida por Doctor Agua en Bogotá"
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 58vw, 100vw"
                className="aspect-[4/5] w-full rounded-sm border border-ig-mid/20"
              />
              <figcaption className="mt-3 border-b border-ig-mid/25 pb-3 text-xs leading-relaxed text-ig-slate">
                Laguna de alta montaña: reservorio natural del agua potable en el
                altiplano cundiboyacense.
              </figcaption>
            </figure>

            <figure className="col-span-12 min-w-0 sm:col-span-5 sm:mt-24">
              <ParamoPhoto
                src="/images/paramo/nacimiento-paramo.jpg"
                webpSrc="/images/paramo/nacimiento-paramo.webp"
                width={900}
                height={1998}
                alt="Nacimiento de agua potable en el páramo del altiplano cundiboyacense que abastece a Bogotá y la Sabana"
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 42vw, 100vw"
                className="aspect-[4/5] w-full rounded-sm border border-ig-mid/20 sm:aspect-[3/4]"
              />
              <figcaption className="mt-3 border-b border-ig-mid/25 pb-3 text-xs leading-relaxed text-ig-slate">
                Nacimiento en páramo andino: punto de partida del ciclo sanitario
                urbano.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
