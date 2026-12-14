import { BRAND, ROUTES } from "@/lib/constants";
import type { NormativeFaqItem } from "@/lib/faq-data";

export const TANK_WASHING_FAQS: readonly NormativeFaqItem[] = [
  {
    id: "frecuencia-obligatoria-tanques-bogota",
    normativeTag: "Decreto 1575/2007 · Res. 2190/1991",
    question:
      "¿Cada cuánto tiempo exige la Secretaría de Salud el lavado de tanques de agua potable en Bogotá?",
    answer: `En Bogotá D.C., el Decreto 1575 de 2007 y la Resolución 2190 de 1991 establecen la obligación de lavar y desinfectar los tanques de almacenamiento de agua potable como mínimo cada ${BRAND.validityMonths} meses. Esta periodicidad semestral aplica para conjuntos residenciales, edificios en propiedad horizontal, colegios, universidades, clínicas, hospitales, hoteles e industria alimentaria.`,
  },
  {
    id: "documentos-secretaria-salud-tanques",
    normativeTag: `Acta ${BRAND.healthAuthorityAct} · Trazabilidad QR`,
    question:
      "¿Qué documentos entrega Servicios IG SAS - Doctor Agua para auditorías de la Secretaría Distrital de Salud?",
    answer: `Al finalizar cada servicio entregamos: (1) Certificado sanitario oficial con vigencia de ${BRAND.validityMonths} meses, firma del ${BRAND.technicalDirector}, parámetro de cloro residual medido en campo (mg/L) y código QR verificable en ${BRAND.siteDomain}/validar; (2) copia descargable del Concepto Sanitario Favorable vigente Acta ${BRAND.healthAuthorityAct} expedido por la ${BRAND.healthAuthorityIssuer} el ${BRAND.healthAuthorityDateLabel}; y (3) informe técnico fotográfico del estado inicial y final del tanque.`,
  },
  {
    id: "tanques-membrana-pvc-subterraneos-aereos",
    normativeTag: "Subterráneos · Aéreos · Membrana PVC",
    question:
      "¿Qué tipos de tanques de agua potable atienden en Bogotá y la Sabana?",
    answer:
      "Atendemos tanques subterráneos en concreto o fibra de vidrio, tanques aéreos o elevados en polietileno, acero o mampostería, y tanques revestidos con membrana PVC. Para tanques con geomembrana PVC aplicamos cepillado mecánico no abrasivo y dosificación controlada de hipoclorito de sodio para proteger las termofusiones y evitar perforaciones.",
  },
  {
    id: "duracion-suspension-agua-lavado",
    normativeTag: "Programación operativa controlada",
    question:
      "¿Cuánto tiempo permanece suspendido el suministro de agua durante el lavado del tanque?",
    answer:
      "La duración depende de la capacidad volumétrica en m³ y del número de compartimentos del predio. Cuando el edificio cuenta con dos tanques o cámara dividida, programamos el lavado alternado para evitar cortes totales; en tanques únicos coordinamos el vaciado previo con la administración para completar lavado, desinfección y verificación de cloro residual en una jornada operativa controlada.",
  },
  {
    id: "personal-alturas-espacios-confinados",
    normativeTag: "Alturas · Espacios confinados · ARL",
    question:
      "¿El personal que realiza el lavado cuenta con certificación en alturas y espacios confinados?",
    answer: `Sí. Todo el equipo técnico de ${BRAND.legalName} (${BRAND.commercialName}) cuenta con certificación vigente para trabajo seguro en alturas y trabajo en espacios confinados, afiliación activa a seguridad social (EPS, ARL riesgo correspondiente y pensión) y elementos de protección personal para manejo controlado de desinfectantes.`,
  },
];

export const PUMP_MAINTENANCE_FAQS: readonly NormativeFaqItem[] = [
  {
    id: "frecuencia-mantenimiento-motobombas-edificios",
    normativeTag: "Mantenimiento preventivo programado",
    question:
      "¿Cada cuánto se recomienda el mantenimiento preventivo de motobombas y sistemas hidroneumáticos en Bogotá?",
    answer:
      "Para propiedad horizontal, hoteles, clínicas y colegios con operación continua se recomienda mantenimiento preventivo trimestral o semestral. La revisión periódica de la precarga de aire en tanques hidroacumuladores, presostatos, sellos mecánicos y tableros de alternancia evita el ciclado excesivo del motor y reduce fallas súbitas en horas pico.",
  },
  {
    id: "senales-falla-cuarto-de-bombas",
    normativeTag: "Diagnóstico de fallas críticas",
    question:
      "¿Cuáles son las señales de que un sistema hidroneumático requiere diagnóstico técnico inmediato?",
    answer:
      "Las alertas más frecuentes son: encendido y apagado constante de las bombas cada pocos segundos (ciclado corto por pérdida de precarga o membrana rota), caídas de presión en los pisos superiores, goteo continuo por el eje de la motobomba (sello mecánico vencido), ruido metálico o vibración excesiva, golpe de ariete en tuberías y disparos recurrentes del tablero eléctrico.",
  },
  {
    id: "alcance-preventivo-correctivo-bombas",
    normativeTag: "Inspección hidráulica y eléctrica",
    question:
      "¿Qué incluye el mantenimiento preventivo y correctivo de cuartos de bombas de Doctor Agua?",
    answer:
      "Incluye inspección y calibración de presión de arranque y parada, verificación y recarga de aire en tanques hidroacumuladores, revisión de válvulas cheque y de corte, inspección de sellos mecánicos y rodamientos, limpieza y ajuste de tableros de control y alternancia, medición de amperaje nominal en motores y reparación de fugas en colectores y accesorios hidráulicos.",
  },
  {
    id: "montajes-hidraulicos-presion-constante",
    normativeTag: "Montajes y presión constante",
    question:
      "¿Realizan montajes hidráulicos completos y actualización de cuartos de bombas en Bogotá?",
    answer: `Sí. ${BRAND.legalName} (${BRAND.commercialName}) diseña, suministra e instala montajes hidráulicos completos, renovación de colectores en acero o polipropileno, reemplazo de motobombas centrífugas o multietapa, instalación de tanques hidroacumuladores y puesta en marcha de sistemas de presión constante con alternancia automatizada en Bogotá D.C. y municipios de la Sabana.`,
  },
  {
    id: "programacion-conjunta-tanques-y-bombas",
    normativeTag: "Jornada integral tanques + bombas",
    question:
      "¿Se puede coordinar la revisión de motobombas el mismo día del lavado semestral de tanques?",
    answer:
      "Sí. Programar el mantenimiento preventivo del cuarto de bombas junto con el lavado y desinfección semestral de los tanques de agua potable aprovecha la misma parada hidráulica controlada, optimiza los tiempos de la administración y asegura tanto la calidad microbiológica del agua como la presión estable en toda la red.",
  },
];

export function buildTankWashingPageSchemas() {
  const pageUrl = `${BRAND.siteUrl}${ROUTES.tankWashingBogota}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Lavado y Desinfección de Tanques de Agua Potable en Bogotá",
    serviceType: "Lavado y desinfección de tanques de agua potable",
    url: pageUrl,
    description: `Servicio técnico certificado de lavado y desinfección de tanques de agua potable (aéreos, subterráneos y membrana PVC) en Bogotá D.C. y la Sabana. Ejecutado por ${BRAND.napName} con Concepto Sanitario Favorable Acta ${BRAND.healthAuthorityAct}, medición de cloro residual e informe fotográfico en cumplimiento del Decreto 1575 de 2007 y Resolución 2190 de 1991.`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${BRAND.siteUrl}/#organization`,
      name: BRAND.napName,
      telephone: BRAND.phoneE164,
      url: BRAND.siteUrl,
    },
    areaServed: BRAND.areaServed.map((place) => ({
      "@type": place === "Bogotá D.C." ? "AdministrativeArea" : "City",
      name: place,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Modalidades de lavado y desinfección de tanques",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Lavado y desinfección de tanques subterráneos de agua potable",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Lavado y desinfección de tanques aéreos y elevados",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Lavado especializado de tanques con membrana PVC",
          },
        },
      ],
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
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
        name: "Lavado de tanques en Bogotá",
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TANK_WASHING_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return { serviceSchema, breadcrumbSchema, faqSchema };
}

export function buildPumpMaintenancePageSchemas() {
  const pageUrl = `${BRAND.siteUrl}${ROUTES.pumpMaintenanceBogota}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Mantenimiento de Motobombas y Sistemas Hidroneumáticos en Bogotá",
    serviceType:
      "Mantenimiento preventivo y correctivo de motobombas y sistemas hidroneumáticos",
    url: pageUrl,
    description: `Servicio de ingeniería hidráulica de ${BRAND.napName}: mantenimiento preventivo y correctivo de motobombas, diagnóstico de cuartos de bombas, calibración de presión, cambio de sellos mecánicos, tableros de alternancia y montajes hidráulicos completos en Bogotá D.C. y la Sabana.`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${BRAND.siteUrl}/#organization`,
      name: BRAND.napName,
      telephone: BRAND.phoneE164,
      url: BRAND.siteUrl,
    },
    areaServed: BRAND.areaServed.map((place) => ({
      "@type": place === "Bogotá D.C." ? "AdministrativeArea" : "City",
      name: place,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de sistemas hidroneumáticos y motobombas",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mantenimiento preventivo programado de cuartos de bombas",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mantenimiento correctivo de motobombas, sellos mecánicos y fugas",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Montajes hidráulicos completos y sistemas de presión constante",
          },
        },
      ],
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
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
        name: "Mantenimiento de motobombas en Bogotá",
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PUMP_MAINTENANCE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return { serviceSchema, breadcrumbSchema, faqSchema };
}
