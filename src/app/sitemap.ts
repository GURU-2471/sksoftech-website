import type { MetadataRoute } from "next";
import { COMPANY_INFO, DEFAULT_BLOG_POSTS } from "@/lib/data/siteData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/blog",
    "/team",
    "/testimonials",
    "/contact",
    "/brochure",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${COMPANY_INFO.domain}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const blogRoutes = DEFAULT_BLOG_POSTS.map((post) => ({
    url: `${COMPANY_INFO.domain}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
