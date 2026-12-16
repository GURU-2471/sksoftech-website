import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  title,
  subtitle,
  breadcrumb,
}: {
  title: string;
  subtitle: string;
  breadcrumb: string;
}) {
  return (
    <section className="bg-gradient-to-br from-[#023047] via-[#064362] to-[#219EBC] text-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#8ECAE6] mb-4"
        >
          <Link href="/" className="hover:text-[#FFB703] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#FFB703]" aria-hidden="true" />
          <span className="text-[#FFB703] font-medium">{breadcrumb}</span>
        </nav>

        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
          {title}
        </h1>
        <p className="text-[#EAF6FB] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
