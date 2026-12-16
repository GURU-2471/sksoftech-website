import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import ServicesCatalogClient from "@/components/sections/ServicesCatalogClient";
import { COMPANY_INFO } from "@/lib/data/siteData";

export const metadata: Metadata = {
  title: "Services — All 11 Digital Verticals",
  description:
    "Explore all 11 SK Softech service categories: Website Development, E-Commerce, Maintenance, Custom Software, Social Media, Graphic Design, Reels, SEO/AEO/GEO, Google/Meta Ads, Content & Monthly Growth Packages.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="All 11 digital service verticals organized clearly across 4 pillars. Choose what fits your business stage and request our full Service & Price Guide."
        breadcrumb="Services"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServicesCatalogClient />

          {/* Bottom Guidance CTA */}
          <div className="mt-14 bg-[#023047] text-white rounded-2xl p-8 sm:p-10 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
              Not Sure Which Package Fits Your Business?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-6">
              Tell us your business type and goal—we will recommend the right starting option and
              share our detailed Service &amp; Price Guide within 1 business day.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/contact?service=Request%20Full%20Service%20%26%20Price%20Guide%20PDF"
                className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-[#FFB703] hover:bg-white text-[#023047] font-semibold text-base transition-colors inline-flex items-center justify-center"
              >
                Request Service &amp; Price Guide
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-base transition-colors inline-flex items-center justify-center"
              >
                Call {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
