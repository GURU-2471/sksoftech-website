"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  PhoneCall,
  Search,
  X,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/data/siteData";

interface SearchResult {
  type: string;
  title: string;
  subtitle: string;
  href: string;
}

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
];

const DROPDOWN_LINKS = [
  { label: "Our Blog", href: "/blog" },
  { label: "Our Team", href: "/team" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Service Guide", href: "/brochure" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setPagesOpen(false);
  };

  const openSearch = () => {
    dialogRef.current?.showModal();
    setTimeout(() => searchInputRef.current?.focus(), 40);
  };

  const closeSearch = () => {
    dialogRef.current?.close();
  };

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setResults(data.results || []);
        }
      } catch {
        // Ignore abort
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#023047] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px] gap-4">
            {/* Dual-Tone Brand Wordmark */}
            <Link
              href="/"
              className="font-display text-2xl sm:text-[28px] font-bold tracking-tight inline-flex items-center gap-0.5 shrink-0 min-h-[44px]"
            >
              <span className="text-white">SK</span>
              <span className="text-[#FFB703]">Softech</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {PRIMARY_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3.5 py-2 rounded-lg text-[15px] font-medium transition-colors ${
                      active ? "text-[#FFB703]" : "text-white/95 hover:text-[#FFB703]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Pages Dropdown */}
              <div className="relative group">
                <button
                  type="button"
                  onClick={() => setPagesOpen((v) => !v)}
                  aria-expanded={pagesOpen}
                  className="px-3.5 py-2 rounded-lg text-[15px] font-medium text-white/95 hover:text-[#FFB703] transition-colors inline-flex items-center gap-1"
                >
                  <span>Pages</span>
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                </button>
                <div
                  className={`absolute left-0 top-full pt-2 w-48 transition-all duration-200 ${
                    pagesOpen
                      ? "opacity-100 pointer-events-auto translate-y-0"
                      : "opacity-0 pointer-events-none translate-y-1 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0"
                  }`}
                >
                  <div className="bg-white text-slate-800 rounded-xl shadow-xl border border-slate-100 py-2 overflow-hidden">
                    {DROPDOWN_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={closeMenus}
                        className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                          pathname === sub.href
                            ? "bg-blue-50 text-[#219EBC]"
                            : "hover:bg-slate-50 hover:text-[#219EBC]"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className={`px-3.5 py-2 rounded-lg text-[15px] font-medium transition-colors ${
                  pathname === "/contact"
                    ? "text-[#FFB703]"
                    : "text-white/95 hover:text-[#FFB703]"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Desktop Right: Phone CTA + Working Search Button */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-3 group pr-4 border-r border-white/25"
              >
                <span className="w-10 h-10 rounded-full bg-white/15 group-hover:bg-[#FFB703] group-hover:text-[#023047] transition-colors inline-flex items-center justify-center">
                  <PhoneCall className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-xs text-blue-100">Have any questions?</span>
                  <span className="text-sm font-semibold text-[#FFB703] group-hover:text-white transition-colors">
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={openSearch}
                aria-label="Search services, solutions, and articles"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#FFB703] hover:text-[#023047] transition-colors inline-flex items-center justify-center cursor-pointer"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Controls (44x44px minimum touch targets) */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search site"
                className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#023047] border-t border-white/15 px-4 py-4 space-y-1">
            {[...PRIMARY_LINKS, ...DROPDOWN_LINKS, { label: "Contact", href: "/contact" }].map(
              (item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className={`flex items-center justify-between px-4 min-h-[44px] rounded-lg text-base font-medium transition-colors ${
                      active
                        ? "bg-white/15 text-[#FFB703]"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                  </Link>
                );
              }
            )}

            <div className="pt-3 mt-3 border-t border-white/15">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center justify-center gap-2 w-full min-h-[46px] rounded-full bg-[#FFB703] text-[#023047] font-semibold text-sm"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Native <dialog> Working Instant Search Modal */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeSearch();
        }}
        className="w-[calc(100%-2rem)] max-w-2xl mx-auto mt-16 sm:mt-24 rounded-2xl p-0 bg-white text-slate-900 shadow-2xl border border-slate-200 max-h-[85vh] overflow-y-auto"
      >
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center gap-3 sticky top-0 bg-white">
          <Search className="w-5 h-5 text-[#219EBC] shrink-0" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") closeSearch();
            }}
            placeholder="Search services (e.g., E-Commerce, SEO, Reels, CRM, Billing)..."
            className="w-full text-base outline-none bg-transparent placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="w-11 h-11 rounded-full hover:bg-slate-100 inline-flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <div className="p-4 sm:p-5">
          {loading ? (
            <p className="text-sm text-slate-500 py-4 text-center">Searching...</p>
          ) : results.length === 0 ? (
            <div className="py-6 text-center">
              <p className="text-slate-600 text-sm">
                No exact match for &ldquo;{query}&rdquo;.
              </p>
              <Link
                href="/contact"
                onClick={closeSearch}
                className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-[#219EBC] hover:underline"
              >
                <span>Tell us what you need</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {results.map((item) => (
                <li key={`${item.type}-${item.href}`}>
                  <Link
                    href={item.href}
                    onClick={closeSearch}
                    className="flex items-start justify-between gap-4 py-3 px-2 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#219EBC] bg-blue-50 px-2 py-0.5 rounded-full mb-1">
                        {item.type}
                      </span>
                      <p className="font-display font-semibold text-slate-900 truncate">
                        {item.title}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-1">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 mt-2 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
