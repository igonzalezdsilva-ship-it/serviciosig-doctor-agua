import { BadgeCheck, HardHat, QrCode, ScrollText } from "lucide-react";
import { BRAND } from "@/lib/constants";

const PILLARS = [
  {
    icon: ScrollText,
    title: "Cumplimiento normativo",
    detail: "Decreto 1575 de 2007 y Resolución 2190 de 1991.",
  },
  {
    icon: BadgeCheck,
    title: "Habilitación vigente",
    detail: `Secretaría de Salud de Bogotá (Acta ${BRAND.healthAuthorityAct}).`,
  },
  {
    icon: HardHat,
    title: "Personal certificado",
    detail: "Trabajo seguro en alturas y espacios confinados.",
  },
  {
    icon: QrCode,
    title: "Trazabilidad digital",
    detail: "Certificado verificable por código QR.",
  },
] as const;

export function NormativeStrip() {
  return (
    <section
      id="normativa"
      aria-label="Respaldo normativo"
      className="border-b border-ig-mid/25 bg-ig-mist"
    >
      <ul className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-ig-mid/25 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {PILLARS.map(({ icon: Icon, title, detail }) => (
          <li
            key={title}
            className="flex items-start gap-3.5 py-6 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(odd)]:pr-6 lg:px-6 lg:py-8 lg:first:pl-0 lg:last:pr-0"
          >
            <Icon
              className="mt-0.5 h-5 w-5 shrink-0 text-ig-primary"
              strokeWidth={1.65}
              aria-hidden="true"
            />
            <div>
              <p className="font-heading text-sm font-semibold text-ig-abyss">
                {title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ig-slate">
                {detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
