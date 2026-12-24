export const BRAND = {
  commercialName: "Doctor Agua",
  legalName: "SERVICIOS IG SAS",
  napName: "Servicios IG SAS - Doctor Agua",
  siteDomain: "serviciosig.co",
  siteUrl: "https://serviciosig.co",
  city: "Bogotá D.C.",
  regionCoverage: "Bogotá D.C. y Sabana",
  country: "Colombia",
  phoneLocal: "317 538 7333",
  phoneE164: "+573175387333",
  whatsappDisplay: "+57 317 538 7333",
  whatsappNumber: "573175387333",
  whatsappBusinessUrl: "https://wa.me/message/HSETG3WACQJGE1",
  napSummary:
    "Servicios IG SAS - Doctor Agua | Tel: 317 538 7333 | Bogotá D.C. | serviciosig.co",
  whatsappDefaultMessage:
    "Hola Doctor Agua (SERVICIOS IG SAS), quisiera solicitar una cotización para lavado de tanques o mantenimiento de sistema hidroneumático en Bogotá.",
  normativeReference: "Decreto 1575 de 2007 · Resolución 2190 de 1991",
  healthAuthorityAct: "SQ07C-006270",
  healthAuthorityDate: "2026-05-12",
  healthAuthorityDateLabel: "12 de mayo de 2026",
  healthAuthorityIssuer: "Secretaría Distrital de Salud de Bogotá",
  healthAuthorityPdfPath: "/docs/concepto-sanitario-SQ07C-006270.pdf",
  healthAuthorityPdfUrl:
    "https://serviciosig.co/docs/concepto-sanitario-SQ07C-006270.pdf",
  healthAuthorityPdfFilename: "Concepto-Sanitario-SQ07C-006270.pdf",
  technicalDirector: "Ing. Ivan David Gonzalez Silva",
  validityMonths: 6,
  areaServed: [
    "Bogotá D.C.",
    "Chía",
    "Cajicá",
    "Cota",
    "Sopó",
    "La Calera",
    "Funza",
    "Mosquera",
    "Madrid",
  ],
} as const;

/**
 * Retorna el enlace oficial conectado de WhatsApp Business de SERVICIOS IG SAS.
 * El parámetro opcional se conserva por compatibilidad con llamados que preparan
 * un resumen para copiar/pegar en el chat.
 */
export function getWhatsAppUrl(customMessage?: string): string {
  void customMessage;
  return BRAND.whatsappBusinessUrl;
}

export const NAV_LINKS = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Propósito", href: "/#proposito" },
  { label: "Sectores", href: "/#sectores" },
  { label: "Normativa", href: "/normativa" },
  { label: "Cotizador", href: "/#cotizar" },
] as const;

export const ROUTES = {
  home: "/",
  tankWashingBogota: "/lavado-de-tanques-bogota",
  pumpMaintenanceBogota: "/mantenimiento-motobombas-bogota",
  normativa: "/normativa",
  normativaChecklist: "/normativa/checklist-inspeccion-secretaria-salud-bogota",
  normativaCostos: "/normativa/cuanto-cuesta-lavado-tanques-agua-bogota",
  validate: "/validar",
  validateCode: (code: string) => `/validar/${encodeURIComponent(code.trim())}`,
  adminCertificates: "/admin/certificados",
  quoteAnchor: "/#cotizar",
} as const;
