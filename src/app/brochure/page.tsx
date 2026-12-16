import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { COMMERCIAL_TERMS, COMPANY_INFO, SERVICE_CATALOG } from "@/lib/data/siteData";

export const metadata: Metadata = {
  title: "Service Guide (Printable Overview)",
  description:
    "Clean, complete overview of all 11 SK Softech & Digital Marketing service verticals and commercial terms.",
  alternates: { canonical: "/brochure" },
};

export default function BrochurePage() {
  return (
    <>
      <PageHeader
        title="SK Softech Service Guide"
        subtitle="A clean, numbered overview of all 11 digital service verticals—ready to share or print."
        breadcrumb="Service Guide"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header Card */}
          <div className="rounded-2xl bg-[#F4FAFC] border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#219EBC]">
                {COMPANY_INFO.name}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {COMPANY_INFO.domain} &bull; {COMPANY_INFO.email} &bull; {COMPANY_INFO.phoneDisplay}
              </p>
            </div>
            <Link
              href="/contact?service=Request%20Full%20Service%20%26%20Price%20Guide%20PDF"
              className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>Request Price Guide</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* All 11 Properly Numbered Services */}
          <div className="space-y-6">
            {SERVICE_CATALOG.map((service, index) => (
              <div
                key={service.id}
                className="rounded-2xl border border-slate-200 p-6 sm:p-7 bg-white"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {index + 1}. {service.title}
                  </h3>
                  <span className="text-xs font-semibold text-[#219EBC] bg-blue-50 px-3 py-1 rounded-full">
                    {service.turnaround}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-600 mb-4">
                  {service.shortDescription}
                </p>
                <ul className="space-y-2">
                  {service.tiers.map((tier) => (
                    <li key={tier.name} className="text-sm text-slate-700 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FFB703] shrink-0 mt-1" />
                      <span>
                        <strong className="text-slate-900">{tier.name}:</strong> {tier.summary}{" "}
                        <span className="text-slate-500">(Best for: {tier.bestFor})</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Terms Summary */}
          <div className="rounded-2xl bg-[#023047] text-white p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#FFB703] mb-4">
              Terms &amp; Conditions
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              {COMMERCIAL_TERMS.map((term) => (
                <li key={term} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FFB703] shrink-0 mt-0.5" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
