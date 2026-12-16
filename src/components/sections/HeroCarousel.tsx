"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { assetPath } from "@/lib/assetPath";

const SLIDES = [
  {
    eyebrow: "Your Digital Growth Partner",
    headline: "Websites, E-Commerce & Custom Business Software",
    copy: "We build fast, mobile-first websites, online stores, and practical software that help local and growing businesses win trust and generate enquiries.",
    image: "/images/hero-1.jpg",
    alt: "SK Softech web engineering and design workspace",
    primaryCta: { label: "Explore Services", href: "/services" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },
  {
    eyebrow: "Complete Digital Marketing",
    headline: "Social Media, Reels, SEO, AEO, GEO & Paid Ads",
    copy: "One reliable team in Pune managing your Google & AI search visibility, Instagram reels, branding, and targeted ad campaigns—clearly and honestly.",
    image: "/images/hero-2.jpg",
    alt: "SK Softech digital marketing and brand strategy studio",
    primaryCta: { label: "View Solutions", href: "/projects" },
    secondaryCta: { label: "Request Proposal", href: "/contact" },
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  const current = SLIDES[active];

  return (
    <section
      aria-label="Featured highlights"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center bg-[#023047] overflow-hidden"
    >
      {/* Background Images */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === active ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src={assetPath(slide.image)}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#023047]/75 via-[#023047]/65 to-[#023047]/80" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 text-center">
        <p className="font-display text-[#FFB703] text-sm sm:text-base md:text-lg font-semibold tracking-wider uppercase mb-3">
          {current.eyebrow}
        </p>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.15] tracking-tight max-w-4xl mx-auto mb-5">
          {current.headline}
        </h1>

        <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
          {current.copy}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
          <Link
            href={current.primaryCta.href}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-[#FFB703] hover:bg-[#FB8500] text-[#023047] font-semibold text-base transition-colors inline-flex items-center justify-center shadow-lg"
          >
            {current.primaryCta.label}
          </Link>
          <Link
            href={current.secondaryCta.href}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-[#219EBC] hover:bg-[#023047] text-white font-semibold text-base transition-colors inline-flex items-center justify-center shadow-lg border border-[#8ECAE6]/35"
          >
            {current.secondaryCta.label}
          </Link>
        </div>

        {/* Slide Indicators */}
        <div className="mt-10 flex items-center justify-center gap-3" role="tablist" aria-label="Hero slides">
          {SLIDES.map((s, idx) => (
            <button
              key={s.eyebrow}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`Show slide ${idx + 1}`}
              onClick={() => setActive(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === active ? "w-10 bg-[#FFB703]" : "w-5 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop Prev / Next Pill Arrows */}
      <button
        type="button"
        onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
        aria-label="Previous slide"
        className="hidden md:inline-flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-20 w-16 h-14 rounded-r-full bg-[#219EBC]/85 hover:bg-[#FFB703] text-white hover:text-[#023047] transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
        aria-label="Next slide"
        className="hidden md:inline-flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-20 w-16 h-14 rounded-l-full bg-[#219EBC]/85 hover:bg-[#FFB703] text-white hover:text-[#023047] transition-colors cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" aria-hidden="true" />
      </button>
    </section>
  );
}
