import type { MetadataRoute } from "next";
import { resolveConfiguredSiteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = resolveConfiguredSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
