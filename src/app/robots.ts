import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/lib/data/siteData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin"],
      },
    ],
    sitemap: `${COMPANY_INFO.domain}/sitemap.xml`,
  };
}
