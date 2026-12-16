import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import BlogSection from "@/components/sections/BlogSection";
import { getBlogPostsForSite } from "@/lib/data/siteData";

export const metadata: Metadata = {
  title: "Blog & Digital Guides",
  description:
    "Plain-English guides on website planning, e-commerce, SEO, AEO, GEO, and digital marketing for Indian businesses.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getBlogPostsForSite();

  return (
    <>
      <PageHeader
        title="Our Blog & Practical Guides"
        subtitle="Straightforward advice for business owners navigating websites, online stores, search visibility, and social media."
        breadcrumb="Blog"
      />
      <BlogSection posts={posts} />
    </>
  );
}
