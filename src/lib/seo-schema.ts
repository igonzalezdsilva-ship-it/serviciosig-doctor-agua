import { BRAND, ROUTES } from "@/lib/constants";
import { NORMATIVE_FAQS } from "@/lib/faq-data";

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${BRAND.siteUrl}/#organization`,
    name: BRAND.napName,
    alternateName: BRAND.commercialName,
    legalName: BRAND.legalName,
    description:
      "Servicios IG SAS - Doctor Agua: lavado y desinfección certificada de tanques de agua potable (aéreos, subterráneos y membrana PVC), mantenimiento preventivo y correctivo de sistemas hidroneumáticos y motobombas, y montajes hidráulicos completos en Bogotá D.C. y el altiplano cundiboyacense.",
    url: BRAND.siteUrl,
    telephone: BRAND.phoneE164,
    priceRange: "$$",
    image: `${BRAND.siteUrl}/images/paramo/hero-paramo.jpg`,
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
      name: "Servicios Sanitarios e Hidráulicos — Servicios IG SAS - Doctor Agua",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Lavado y Desinfección de Tanques de Agua Potable (Aéreos, Subterráneos y Membrana PVC)",
            serviceType: "Lavado y desinfección de tanques de agua potable",
            url: `${BRAND.siteUrl}${ROUTES.tankWashingBogota}`,
            provider: {
              "@id": `${BRAND.siteUrl}/#organization`,
            },
            areaServed: BRAND.areaServed,
            description:
              "Lavado mecánico, desinfección controlada con hipoclorito de sodio, medición de cloro residual, informe técnico fotográfico y certificado sanitario verificable por código QR con vigencia de 6 meses (Decreto 1575 de 2007 y Resolución 2190 de 1991).",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mantenimiento Preventivo y Correctivo de Sistemas Hidroneumáticos y Motobombas",
            serviceType: "Mantenimiento de motobombas y sistemas hidroneumáticos",
            url: `${BRAND.siteUrl}${ROUTES.pumpMaintenanceBogota}`,
            provider: {
              "@id": `${BRAND.siteUrl}/#organization`,
            },
            areaServed: BRAND.areaServed,
            description:
              "Diagnóstico de cuartos de bombas, calibración de presión, revisión de sellos mecánicos, tableros de control, tanques hidroacumuladores y reparación de fugas para propiedad horizontal, colegios, hospitales, hoteles e industria.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Montajes Hidráulicos Completos",
            serviceType: "Montajes e instalaciones hidráulicas",
            url: `${BRAND.siteUrl}${ROUTES.pumpMaintenanceBogota}`,
            provider: {
              "@id": `${BRAND.siteUrl}/#organization`,
            },
            areaServed: BRAND.areaServed,
            description:
              "Diseño, suministro, instalación y puesta en marcha de cuartos de bombas, sistemas de presión constante, tuberías y automatización hidráulica en Bogotá D.C. y la Sabana.",
          },
        },
      ],
    },
  };
}

export function buildFaqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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
