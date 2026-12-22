import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { COMPANY_INFO, DEFAULT_BLOG_POSTS, getBlogPostsForSite } from "@/lib/data/siteData";
import { assetPath } from "@/lib/assetPath";

export function generateStaticParams() {
  return DEFAULT_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getBlogPostsForSite();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = await getBlogPostsForSite();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: COMPANY_INFO.name },
    publisher: { "@type": "Organization", name: COMPANY_INFO.name, url: COMPANY_INFO.domain },
    mainEntityOfPage: `${COMPANY_INFO.domain}/blog/${post.slug}`,
  };

  return (
    <article className="py-12 sm:py-16 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#219EBC] hover:underline mb-6 min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Articles</span>
        </Link>

        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#219EBC] bg-blue-50 px-3 py-1 rounded-full mb-3">
          {post.category}
        </span>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-8">
          <span className="font-medium text-slate-700">{post.author}</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
            {post.publishedDate}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-4 h-4 text-[#219EBC]" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-md mb-8">
          <Image src={assetPath(post.image)} alt={post.title} fill className="object-cover" priority />
        </div>

        <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F4FAFC] border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Want help applying this to your business?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Talk to SK Softech for a plain-English consultation and 1-business-day proposal.
            </p>
          </div>
          <Link
            href="/contact"
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#219EBC] hover:bg-[#FFB703] text-white hover:text-[#023047] font-semibold text-sm transition-colors shrink-0 inline-flex items-center"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </article>
  );
}
