"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Lock, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BRAND, NAV_LINKS, ROUTES } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === ROUTES.home;
  const isValidateRoute = pathname?.startsWith(ROUTES.validate);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sobre la fotografía del Hero antes de hacer scroll usamos la variante blanca limpia.
  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        overHero
          ? "border-b border-white/15 bg-gradient-to-b from-ig-abyss/75 via-ig-abyss/40 to-transparent"
          : "border-b border-ig-mid/25 bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <BrandLogo variant={overHero ? "white" : "color"} />

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-200 ${
                overHero
                  ? "text-white/90 hover:text-white"
                  : "text-ig-slate hover:text-ig-abyss"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${BRAND.phoneE164}`}
            className={`tabular-data hidden items-center gap-1.5 text-xs font-medium transition-colors xl:inline-flex ${
              overHero
                ? "text-white/85 hover:text-white"
                : "text-ig-slate hover:text-ig-abyss"
            }`}
            aria-label={`Llamar a ${BRAND.napName} al ${BRAND.phoneLocal} en ${BRAND.city}`}
          >
            <Phone
              className={`h-3.5 w-3.5 ${overHero ? "text-ig-sky" : "text-ig-primary"}`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{BRAND.phoneLocal}</span>
          </a>

          <Link
            href={ROUTES.validate}
            className={`inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
              overHero
                ? "border-white/40 bg-ig-abyss/35 text-white hover:border-white hover:bg-white hover:text-ig-abyss"
                : isValidateRoute
                  ? "border-ig-primary bg-ig-mist text-ig-abyss"
                  : "border-ig-mid/40 bg-white text-ig-abyss hover:border-ig-primary hover:bg-ig-mist"
            }`}
          >
            <ShieldCheck
              className={`h-4 w-4 ${overHero ? "text-ig-sky" : "text-ig-primary"}`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Validar Certificado</span>
          </Link>

          <Link
            href={ROUTES.quoteAnchor}
            className="inline-flex items-center gap-1.5 rounded-md bg-ig-primary px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-ig-abyss"
          >
            <span>Solicitar Cotización</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <Link
            href={ROUTES.adminCertificates}
            title="Acceso administrativo — Emitir certificados"
            aria-label="Acceso administrativo — Panel de certificados"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors duration-200 ${
              overHero
                ? "border-white/30 bg-ig-abyss/30 text-white/85 hover:border-white hover:bg-white hover:text-ig-abyss"
                : pathname?.startsWith("/admin")
                  ? "border-ig-primary bg-ig-mist text-ig-primary"
                  : "border-ig-mid/35 bg-white text-ig-slate hover:border-ig-abyss hover:text-ig-abyss"
            }`}
          >
            <Lock className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors md:hidden ${
            overHero
              ? "border-white/35 bg-ig-abyss/35 text-white hover:bg-ig-abyss/60"
              : "border-ig-mid/35 bg-white text-ig-abyss hover:bg-ig-mist"
          }`}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileOpen
              ? "Cerrar menú de navegación"
              : "Abrir menú de navegación"
          }
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-ig-mid/25 bg-white px-5 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-ig-mid/15">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-ig-abyss hover:text-ig-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-ig-mid/25 pt-4">
            <Link
              href={ROUTES.validate}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ig-mid/40 bg-ig-mist px-4 py-2.5 text-sm font-medium text-ig-abyss"
            >
              <ShieldCheck
                className="h-4 w-4 text-ig-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Validar Certificado</span>
            </Link>

            <Link
              href={ROUTES.quoteAnchor}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-ig-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-ig-abyss"
            >
              <span>Solicitar Cotización</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <Link
              href={ROUTES.adminCertificates}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ig-mid/30 bg-ig-surface px-4 py-2.5 text-xs font-medium text-ig-slate hover:text-ig-abyss"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Acceso administrativo (Emitir certificados)</span>
            </Link>

            <p className="tabular-data pt-2 text-left text-[0.75rem] text-ig-slate">
              {BRAND.napSummary}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
