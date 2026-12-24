import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/lavado-de-tanques-bogota",
          "/mantenimiento-motobombas-bogota",
          "/normativa",
          "/validar",
        ],
        disallow: ["/admin", "/admin/", "/api/admin/"],
      },
    ],
    sitemap: `${BRAND.siteUrl}/sitemap.xml`,
    host: BRAND.siteUrl,
  };
}
