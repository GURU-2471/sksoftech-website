import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Share2 } from "lucide-react";
import type { BlogArticleItem } from "@/lib/data/siteData";
import { assetPath } from "@/lib/assetPath";

export default function BlogSection({ posts }: { posts: BlogArticleItem[] }) {
  return (
    <section className="py-16 sm:py-24 bg-[#F4FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
            Our Blog
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-3">
            Latest Insights &amp; Practical Guides
          </h2>
          <p className="text-slate-600 text-base">
            Clear, jargon-free articles to help business owners make smart digital decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(0, 3).map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_35px_rgba(15,23,42,0.07)] border border-slate-100 flex flex-col group"
            >
              {/* Image + Floating Category Badge */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={assetPath(post.image)}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 right-4 bg-[#219EBC] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow">
                  {post.category}
                </span>
              </div>

              {/* Action Strip Overlapping Seam */}
              <div className="px-6 -mt-5 relative z-10 flex items-center justify-between gap-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="min-h-[40px] px-5 py-2 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white text-xs sm:text-sm font-semibold shadow transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Share ${post.title}`}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-[#219EBC] hover:bg-[#FFB703] text-white hover:text-[#023047] text-xs font-semibold shadow transition-colors inline-flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Share</span>
                </Link>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#219EBC] text-white font-display font-bold text-xs flex items-center justify-center ring-4 ring-blue-50 shrink-0">
                    SK
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{post.author}</p>
                    <p className="text-xs font-medium text-[#FB8500] inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" aria-hidden="true" />
                      <span>{post.publishedDate}</span>
                    </p>
                  </div>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#219EBC] transition-colors leading-snug mb-2.5">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">{post.excerpt}</p>
              </div>

              {/* Full-Width Royal Blue Bottom Meta Bar */}
              <div className="bg-[#219EBC] text-white px-6 py-3 flex items-center justify-between text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 text-blue-100">
                  <Clock className="w-3.5 h-3.5 text-[#FFB703]" aria-hidden="true" />
                  {post.readTime}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-[#FFB703] hover:text-white transition-colors"
                >
                  Open Guide &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
