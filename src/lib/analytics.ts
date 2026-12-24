"use client";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetIdOrEventName: string | Date,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

export type WhatsAppClickLocation =
  | "header"
  | "hero"
  | "floating"
  | "footer"
  | "cotizador"
  | "service_page"
  | "normativa"
  | "validar"
  | "admin";

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === "undefined") {
    return;
  }
  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanParams[key] = value;
    }
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...cleanParams });
  }
}

export function trackWhatsAppClick(
  location: WhatsAppClickLocation,
  label?: string
): void {
  trackEvent("click_whatsapp", {
    button_location: location,
    link_label: label ?? location,
    page_path:
      typeof window !== "undefined" ? window.location.pathname : undefined,
  });
}

export function trackQuoteSubmit(params: {
  buildingType: string;
  tankCount: number;
  tankLocation: string;
  capacityM3?: string;
  needsPumps: boolean;
}): void {
  trackEvent("submit_cotizador", {
    building_type: params.buildingType,
    tank_count: params.tankCount,
    tank_location: params.tankLocation,
    capacity_m3: params.capacityM3 || "por_confirmar",
    needs_pumps: params.needsPumps,
  });
}

export function trackCertificateLookup(code: string): void {
  trackEvent("validar_certificado", {
    certificate_code: code.trim().toUpperCase(),
    page_path:
      typeof window !== "undefined" ? window.location.pathname : "/validar",
  });
}
