"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/data/siteData";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="bg-[#023047] text-slate-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div>
            <Link
              href="/"
              className="font-display text-2xl font-bold tracking-tight inline-flex items-center gap-0.5 mb-4"
            >
              <span className="text-white">SK</span>
              <span className="text-[#FFB703]">Softech</span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              {COMPANY_INFO.tagline}. We build clear, reliable websites, online stores,
              custom business software, and digital marketing systems for businesses of every size.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { label: "Facebook", href: "https://facebook.com", icon: Facebook },
                { label: "Instagram", href: "https://instagram.com", icon: Instagram },
                { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white text-[#219EBC] hover:bg-[#FFB703] hover:text-[#023047] transition-colors inline-flex items-center justify-center"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#FFB703] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Services", href: "/services" },
                { label: "Industry Solutions", href: "/projects" },
                { label: "Latest Insights", href: "/blog" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#FFB703] transition-colors py-0.5"
                  >
                    <ChevronRight className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources & Legal */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#FFB703] mb-4">
              Resources &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Service Guide (Printable)", href: "/brochure" },
                { label: "Our Team", href: "/team" },
                { label: "Client Testimonials", href: "/testimonials" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#FFB703] transition-colors py-0.5"
                  >
                    <ChevronRight className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#FFB703] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 pb-3 border-b border-white/10">
                <MapPin className="w-4 h-4 text-[#FFB703] mt-1 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.location}</span>
              </li>
              <li className="flex items-start gap-3 pb-3 border-b border-white/10">
                <Phone className="w-4 h-4 text-[#FFB703] mt-1 shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-[#FFB703] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#FFB703] mt-1 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#FFB703] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row — 100% SK Softech Owned, Zero Third-Party Credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-400">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-[#FFB703] font-medium">{COMPANY_INFO.name}</span>. All rights
            reserved.
          </p>
          <p className="text-slate-400">
            Crafted in Pune, Maharashtra &bull;{" "}
            <Link href="/admin/login" className="hover:text-white transition-colors">
              Admin
            </Link>
          </p>
        </div>
      </div>

      {/* Fixed Back-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white shadow-lg transition-colors inline-flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </footer>
  );
}
