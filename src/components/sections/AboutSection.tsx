import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { assetPath } from "@/lib/assetPath";

export default function AboutSection() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Overlapping Dual Photos (Safely bounded for 360px mobile & desktop) */}
          <div className="lg:col-span-5 relative pb-12 sm:pb-16">
            <div className="relative w-[82%] aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-slate-100">
              <Image
                src={assetPath("/images/about-1.jpg")}
                alt="SK Softech engineering and design collaboration"
                fill
                sizes="(max-width: 1024px) 82vw, 38vw"
                className="object-cover"
              />
            </div>
            <div className="relative -mt-20 sm:-mt-28 ml-auto w-[72%] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src={assetPath("/images/about-2.jpg")}
                alt="Mobile-first storefront and business app layout"
                fill
                sizes="(max-width: 1024px) 72vw, 32vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Plain-English Positioning Copy */}
          <div className="lg:col-span-7">
            <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-5">
              About SK Softech &amp; Our Practical Approach to Digital Growth
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-4">
              Whether you run a local shop, clinic, salon, restaurant, real-estate business, or
              a growing company, technology should make your business easier to run—not harder to
              understand.
            </p>
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              Based in Pune, Maharashtra, SK Softech brings web development, e-commerce, custom
              software, branding, reels, SEO/AEO/GEO, and paid ads under one roof. We explain
              every option in plain language, confirm timelines in writing, and build fast,
              dependable digital systems you truly own.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                "5+ Core Digital Services Under One Roof",
                "Clear Scope & 1-Business-Day Proposal",
                "100% Code, Domain & Asset Ownership",
                "Ethical Marketing — Zero Fake Promises",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#FFB703] shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="min-h-[48px] px-8 py-3 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white font-semibold text-base transition-colors inline-flex items-center justify-center shadow-md"
            >
              More Details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
