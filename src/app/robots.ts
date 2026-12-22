import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/lib/data/siteData";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const blocked = ["/admin", "/api/admin"];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: blocked },
      { userAgent: "GPTBot", allow: "/", disallow: blocked },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: blocked },
      { userAgent: "Google-Extended", allow: "/", disallow: blocked },
      { userAgent: "PerplexityBot", allow: "/", disallow: blocked },
      { userAgent: "ClaudeBot", allow: "/", disallow: blocked },
    ],
    sitemap: `${COMPANY_INFO.domain}/sitemap.xml`,
  };
}
