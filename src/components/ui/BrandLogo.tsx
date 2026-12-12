import Link from "next/link";
import { BRAND, ROUTES } from "@/lib/constants";

interface BrandLogoProps {
  /** "color": azules originales sobre fondo claro; "white": monocromático blanco sobre fondo oscuro o foto. */
  variant?: "color" | "white";
  showDivision?: boolean;
  href?: string | null;
}

export function BrandLogo({
  variant = "color",
  showDivision = true,
  href = ROUTES.home,
}: BrandLogoProps) {
  const isWhite = variant === "white";

  const content = (
    <span className="inline-flex items-center gap-3.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/logo-servicios-ig.png"
        alt="Logotipo corporativo SERVICIOS IG SAS"
        width={56}
        height={46}
        className={`h-11 w-auto shrink-0 object-contain transition-all duration-200 sm:h-12 ${
          isWhite ? "brightness-0 invert" : ""
        }`}
      />

      {showDivision && (
        <>
          <span
            aria-hidden="true"
            className={`h-7 w-px shrink-0 transition-colors duration-200 ${
              isWhite ? "bg-white/35" : "bg-ig-mid/40"
            }`}
          />
          <span className="flex flex-col leading-none">
            <span
              className={`font-heading text-[0.6875rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${
                isWhite ? "text-white" : "text-ig-abyss"
              }`}
            >
              {BRAND.commercialName}
            </span>
            <span
              className={`mt-1 text-[0.625rem] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                isWhite ? "text-ig-sky" : "text-ig-slate"
              }`}
            >
              Ingeniería Sanitaria
            </span>
          </span>
        </>
      )}
    </span>
  );

  if (href === null) {
    return <span className="inline-flex items-center">{content}</span>;
  }

  return (
    <Link
      href={href}
      className="group inline-flex items-center focus-visible:rounded-sm"
      aria-label={`${BRAND.napSummary} — ir al inicio`}
    >
      {content}
    </Link>
  );
}
