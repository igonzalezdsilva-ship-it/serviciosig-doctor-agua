import type { MetadataRoute } from "next";
import { BRAND, ROUTES } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${BRAND.siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BRAND.siteUrl}${ROUTES.tankWashingBogota}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BRAND.siteUrl}${ROUTES.pumpMaintenanceBogota}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BRAND.siteUrl}${ROUTES.normativa}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BRAND.siteUrl}${ROUTES.normativaChecklist}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BRAND.siteUrl}${ROUTES.normativaCostos}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BRAND.siteUrl}${ROUTES.validate}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];
}
