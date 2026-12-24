"use client";

import type { ReactNode } from "react";
import { getWhatsAppUrl } from "@/lib/constants";
import {
  trackWhatsAppClick,
  type WhatsAppClickLocation,
} from "@/lib/analytics";

interface TrackedWhatsAppLinkProps {
  location: WhatsAppClickLocation;
  label?: string;
  customMessage?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export function TrackedWhatsAppLink({
  location,
  label,
  customMessage,
  className,
  ariaLabel,
  children,
}: TrackedWhatsAppLinkProps) {
  return (
    <a
      href={getWhatsAppUrl(customMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackWhatsAppClick(location, label)}
      className={className}
    >
      {children}
    </a>
  );
}
