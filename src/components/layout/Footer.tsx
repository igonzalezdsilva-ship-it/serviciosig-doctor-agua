import Link from "next/link";
import { Globe, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedWhatsAppLink";
import { BRAND, ROUTES } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-ig-mid/25 bg-ig-abyss text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 border-b border-ig-mid/25 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo variant="white" />

            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/78">
              <strong className="font-semibold text-white">{BRAND.legalName}</strong>{" "}
              ejecuta lavado y desinfección de tanques de agua potable,
              mantenimiento de sistemas hidroneumáticos y montajes hidráulicos
              en {BRAND.city} y el altiplano cundiboyacense a través de su línea
              especializada {BRAND.commercialName}.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-sm border border-ig-mid/35 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-ig-sky">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-ig-sky"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>
                Concepto Sanitario Favorable · Acta {BRAND.healthAuthorityAct} ·{" "}
                {BRAND.normativeReference}
              </span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            <div>
              <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-ig-sky">
                Plataforma
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/78">
                <li>
                  <Link href={ROUTES.home} className="transition-colors hover:text-white">
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.tankWashingBogota}
                    className="transition-colors hover:text-white"
                  >
                    Lavado de tanques en Bogotá
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.pumpMaintenanceBogota}
                    className="transition-colors hover:text-white"
                  >
                    Motobombas e hidroneumáticos
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.normativa}
                    className="transition-colors hover:text-white"
                  >
                    Guía normativa 2026–2027
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.quoteAnchor}
                    className="transition-colors hover:text-white"
                  >
                    Cotizador técnico
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.validate}
                    className="transition-colors hover:text-white"
                  >
                    Validar certificado
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.adminCertificates}
                    className="transition-colors hover:text-white"
                  >
                    Panel administrativo
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-ig-sky">
                Cobertura
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/78">
                {BRAND.areaServed.join(", ")}.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-ig-sky">
                Contacto oficial
              </h2>
              <address className="mt-4 space-y-3 text-sm not-italic text-white/80">
                <p className="font-medium text-white">{BRAND.legalName}</p>
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-ig-sky"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>
                    {BRAND.city}, {BRAND.country}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-ig-sky"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${BRAND.phoneE164}`}
                    className="tabular-data transition-colors hover:text-white"
                  >
                    Tel: {BRAND.phoneLocal}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-ig-sky"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <TrackedWhatsAppLink
                    location="footer"
                    label="footer_whatsapp"
                    className="tabular-data transition-colors hover:text-white"
                  >
                    WhatsApp: {BRAND.phoneLocal}
                  </TrackedWhatsAppLink>
                </p>
                <p className="flex items-center gap-2.5">
                  <Globe
                    className="h-4 w-4 shrink-0 text-ig-sky"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <a
                    href={BRAND.siteUrl}
                    className="transition-colors hover:text-white"
                  >
                    {BRAND.siteDomain}
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-data">
            © {currentYear} {BRAND.napSummary}
          </p>
          <p>Vigencia sanitaria obligatoria cada {BRAND.validityMonths} meses.</p>
        </div>
      </div>
    </footer>
  );
}
