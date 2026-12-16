import Link from "next/link";
import {
  Cpu,
  Globe,
  Megaphone,
  Search,
  Share2,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import { SERVICE_CATALOG } from "@/lib/data/siteData";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  ShoppingBag,
  Cpu,
  Search,
  Megaphone,
  Share2,
};

export default function ServicesSection() {
  const featured = SERVICE_CATALOG.filter((s) => s.featuredOnHome).slice(0, 6);

  return (
    <section className="py-16 sm:py-24 bg-[#F4FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
            Our Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-3">
            Services Built Specifically For Your Business
          </h2>
          <p className="text-slate-600 text-base">
            From your very first website to custom software and full monthly digital marketing—clear
            deliverables tailored to your goal.
          </p>
        </div>

        {/* 3x2 Curtain-Hover Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.map((service) => {
            const Icon = ICON_MAP[service.icon] || Globe;
            return (
              <article
                key={service.id}
                className="service-card group bg-white rounded-2xl p-7 sm:p-8 text-center shadow-[0_10px_40px_rgba(15,23,42,0.08)] border border-slate-100 flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-blue-50 group-hover:bg-white/15 flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon className="w-10 h-10 text-[#219EBC] group-hover:text-[#FFB703] transition-colors duration-300" />
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-white transition-colors duration-300 mb-3">
                  {service.title}
                </h3>

                <p className="text-slate-600 group-hover:text-blue-100 text-sm sm:text-[15px] leading-relaxed mb-6 flex-1 transition-colors duration-300">
                  {service.shortDescription}
                </p>

                <Link
                  href={`/services#${service.slug}`}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#FFB703] text-[#023047] group-hover:bg-white group-hover:text-[#219EBC] font-semibold text-sm transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="min-h-[48px] px-8 py-3 rounded-full bg-[#219EBC] hover:bg-[#023047] text-white font-semibold text-base transition-colors inline-flex items-center gap-2 shadow-md"
          >
            <span>Explore All 11 Service Categories</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
