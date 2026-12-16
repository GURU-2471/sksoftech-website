"use client";

import { useState } from "react";
import { ExternalLink, Star } from "lucide-react";
import { COMPANY_INFO, type TestimonialItem } from "@/lib/data/siteData";

export default function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const [active, setActive] = useState(Math.min(1, Math.max(0, testimonials.length - 1)));

  return (
    <section className="py-16 sm:py-24 bg-[#F4FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
            Client Trust &amp; Reviews
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-3">
            Why Businesses Trust Working With Us
          </h2>
          <p className="text-slate-600 text-base">
            We never publish fabricated quotes. Explore our commitments and read verified client
            feedback on Google Business Reviews.
          </p>
        </div>

        {/* Centered-Active Carousel Grid (Mint Idle -> Crisp White Active) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {testimonials.slice(0, 3).map((item, idx) => {
            const isActive = idx === active;
            return (
              <div
                key={item.clientName}
                onClick={() => setActive(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActive(idx);
                }}
                className={`rounded-2xl p-6 sm:p-7 transition-all duration-300 cursor-pointer flex flex-col border ${
                  isActive
                    ? "bg-white border-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.12)] md:-translate-y-2"
                    : "bg-[#EAF6FB] border-[#8ECAE6] hover:bg-white/90"
                }`}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-[#219EBC] text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
                    {item.clientName.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#219EBC] leading-snug">
                      {item.clientName}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">{item.company}</p>
                    <div className="flex items-center gap-0.5 mt-1" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, s) => (
                        <Star
                          key={s}
                          className="w-3.5 h-3.5 fill-[#FB8500] text-[#FB8500]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200/80 pt-4 flex-1">
                  <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <span className="inline-block text-xs font-semibold text-[#FB8500]">
                    {item.verifiedLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pill Pagination Dots + Google Reviews Link */}
        <div className="mt-8 flex flex-col items-center gap-5">
          <div className="flex items-center gap-2.5">
            {testimonials.slice(0, 3).map((item, idx) => (
              <button
                key={item.clientName}
                type="button"
                aria-label={`Highlight review ${idx + 1}`}
                onClick={() => setActive(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === active ? "w-9 bg-[#219EBC]" : "w-3 bg-[#8ECAE6] hover:bg-[#FFB703]"
                }`}
              />
            ))}
          </div>

          <a
            href={COMPANY_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-6 py-2.5 rounded-full border border-[#219EBC] text-[#219EBC] hover:bg-[#219EBC] hover:text-white font-semibold text-sm transition-colors inline-flex items-center gap-2"
          >
            <span>Verify on Google Business Reviews</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
