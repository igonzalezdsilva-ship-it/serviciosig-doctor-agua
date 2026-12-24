import { BRAND, ROUTES } from "@/lib/constants";
import { NORMATIVE_FAQS } from "@/lib/faq-data";

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "ProfessionalService"],
        "@id": `${BRAND.siteUrl}/#organization`,
        name: BRAND.napName,
        alternateName: BRAND.commercialName,
        legalName: BRAND.legalName,
        description:
          "Doctor Agua — SERVICIOS IG S.A.S.: empresa con Concepto Sanitario Favorable vigente de la Secretaría Distrital de Salud de Bogotá (Acta SQ07C-006270). Especialistas en lavado y desinfección de tanques de agua potable, mantenimiento de motobombas y sistemas hidroneumáticos y diagnóstico estructural de tanques en Bogotá D.C., con certificado sanitario verificable por código QR.",
        url: BRAND.siteUrl,
        telephone: BRAND.phoneE164,
        priceRange: "$$",
        image: `${BRAND.siteUrl}/images/paramo/hero-paramo.webp`,
        logo: `${BRAND.siteUrl}/images/brand/logo-servicios-ig.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bogotá",
          addressRegion: "Bogotá D.C.",
          addressCountry: "CO",
        },
        areaServed: BRAND.areaServed.map((place) => ({
          "@type": place === "Bogotá D.C." ? "AdministrativeArea" : "City",
          name: place,
          containedInPlace: {
            "@type": "Country",
            name: "Colombia",
          },
        })),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: BRAND.phoneE164,
            contactType: "customer service",
            areaServed: "CO",
            availableLanguage: ["Spanish"],
          },
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Concepto Sanitario Favorable",
          name: `Concepto Sanitario Favorable — Acta ${BRAND.healthAuthorityAct}`,
          identifier: BRAND.healthAuthorityAct,
          datePublished: BRAND.healthAuthorityDate,
          recognizedBy: {
            "@type": "GovernmentOrganization",
            name: BRAND.healthAuthorityIssuer,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Bogotá",
              addressRegion: "Bogotá D.C.",
              addressCountry: "CO",
            },
          },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          "@id": `${BRAND.siteUrl}/#services-catalog`,
          name: "Servicios Sanitarios e Hidráulicos — Doctor Agua (SERVICIOS IG S.A.S.)",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: { "@id": `${BRAND.siteUrl}/#service-lavado-tanques` },
            },
            {
              "@type": "Offer",
              itemOffered: { "@id": `${BRAND.siteUrl}/#service-motobombas` },
            },
            {
              "@type": "Offer",
              itemOffered: { "@id": `${BRAND.siteUrl}/#service-diagnostico-tanques` },
            },
          ],
        },
      },
      {
        "@type": "Service",
        "@id": `${BRAND.siteUrl}/#service-lavado-tanques`,
        name: "Lavado y desinfección de tanques de agua potable en Bogotá (aéreos y subterráneos)",
        serviceType: "Lavado y desinfección de tanques de agua potable",
        url: `${BRAND.siteUrl}${ROUTES.tankWashingBogota}`,
        provider: { "@id": `${BRAND.siteUrl}/#organization` },
        areaServed: BRAND.areaServed,
        description:
          "Lavado mecánico y desinfección controlada de tanques aéreos, subterráneos y de membrana PVC con medición de cloro residual, registro fotográfico y certificado de lavado de tanques con validación QR (Decreto 1575 de 2007, Resolución 2190 de 1991 y Resolución 2115 de 2007).",
      },
      {
        "@type": "Service",
        "@id": `${BRAND.siteUrl}/#service-motobombas`,
        name: "Mantenimiento preventivo y correctivo de motobombas y sistemas hidroneumáticos en Bogotá",
        serviceType: "Mantenimiento de motobombas y sistemas hidroneumáticos",
        url: `${BRAND.siteUrl}${ROUTES.pumpMaintenanceBogota}`,
        provider: { "@id": `${BRAND.siteUrl}/#organization` },
        areaServed: BRAND.areaServed,
        description:
          "Mantenimiento preventivo y correctivo de cuartos de bombas, sistemas de presión constante, tableros eléctricos, sellos mecánicos y tanques hidroacumuladores para conjuntos residenciales, hoteles, colegios, clínicas y empresas en Bogotá.",
      },
      {
        "@type": "Service",
        "@id": `${BRAND.siteUrl}/#service-diagnostico-tanques`,
        name: "Diagnóstico estructural e impermeabilización de tanques de agua potable",
        serviceType: "Diagnóstico estructural de tanques de agua potable",
        url: `${BRAND.siteUrl}${ROUTES.tankWashingBogota}`,
        provider: { "@id": `${BRAND.siteUrl}/#organization` },
        areaServed: BRAND.areaServed,
        description:
          "Inspección técnica interna de fisuras, recubrimientos sanitarios, tapas herméticas, válvulas de flotador y hermeticidad de tanques de reserva de agua potable en edificaciones de Bogotá D.C.",
      },
    ],
  };
}

export function buildFaqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BRAND.siteUrl}/#faq`,
    mainEntity: NORMATIVE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildNormativeArticleSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${BRAND.siteUrl}${ROUTES.normativa}#article`,
        headline:
          "Guía 2026–2027 para Administradores: Normativa Obligatoria de Lavado de Tanques de Agua Potable en Bogotá (Decreto 1575 y Resolución 2190)",
        description:
          "Requisitos legales vigentes en Bogotá para propiedad horizontal, colegios, hoteles, clínicas y empresas sobre el lavado semestral de tanques de agua potable, concepto sanitario de la Secretaría Distrital de Salud y validación QR.",
        inLanguage: "es-CO",
        datePublished: "2026-05-15",
        dateModified: "2026-12-24",
        image: `${BRAND.siteUrl}/images/paramo/hero-paramo.webp`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${BRAND.siteUrl}${ROUTES.normativa}`,
        },
        author: {
          "@type": "Organization",
          "@id": `${BRAND.siteUrl}/#organization`,
          name: BRAND.napName,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${BRAND.siteUrl}/#organization`,
          name: BRAND.napName,
          logo: {
            "@type": "ImageObject",
            url: `${BRAND.siteUrl}/images/brand/logo-servicios-ig.png`,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: `${BRAND.siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Normativa de Lavado de Tanques en Bogotá",
            item: `${BRAND.siteUrl}${ROUTES.normativa}`,
          },
        ],
      },
    ],
  };
}
