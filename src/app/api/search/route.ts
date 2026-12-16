import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_BLOG_POSTS,
  INDUSTRY_PROJECTS,
  SERVICE_CATALOG,
} from "@/lib/data/siteData";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();

  if (!q) {
    return NextResponse.json({
      results: [
        ...SERVICE_CATALOG.slice(0, 4).map((s) => ({
          type: "Service",
          title: s.title,
          subtitle: s.shortDescription,
          href: `/services#${s.slug}`,
        })),
      ],
    });
  }

  const serviceMatches = SERVICE_CATALOG.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      s.shortDescription.toLowerCase().includes(q) ||
      s.bestFor.toLowerCase().includes(q) ||
      s.tiers.some((t) => t.name.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q))
  ).map((s) => ({
    type: "Service",
    title: s.title,
    subtitle: s.shortDescription,
    href: `/services#${s.slug}`,
  }));

  const projectMatches = INDUSTRY_PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.industry.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q)
  ).map((p) => ({
    type: "Solution",
    title: p.title,
    subtitle: p.summary,
    href: `/projects#${p.slug}`,
  }));

  const blogMatches = DEFAULT_BLOG_POSTS.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.excerpt.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
  ).map((b) => ({
    type: "Article",
    title: b.title,
    subtitle: b.excerpt,
    href: `/blog/${b.slug}`,
  }));

  return NextResponse.json({
    results: [...serviceMatches, ...projectMatches, ...blogMatches].slice(0, 10),
  });
}
