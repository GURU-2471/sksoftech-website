"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Info } from "lucide-react";
import {
  SERVICE_CATALOG,
  SERVICE_PILLARS,
  type ServicePillarId,
} from "@/lib/data/siteData";

export default function ServicesCatalogClient() {
  const [activePillar, setActivePillar] = useState<ServicePillarId | "all">("all");

  const visibleServices =
    activePillar === "all"
      ? SERVICE_CATALOG
      : SERVICE_CATALOG.filter((s) => s.pillar === activePillar);

  return (
    <div>
      {/* Responsive Pillar Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
        <button
          type="button"
          onClick={() => setActivePillar("all")}
          className={`min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
            activePillar === "all"
              ? "bg-[#219EBC] text-white shadow-md"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          All 11 Services
        </button>
        {SERVICE_PILLARS.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => setActivePillar(pillar.id)}
            className={`min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              activePillar === pillar.id
                ? "bg-[#219EBC] text-white shadow-md"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {pillar.shortLabel}
          </button>
        ))}
      </div>

      {/* Service Cards */}
      <div className="space-y-8">
        {visibleServices.map((service) => (
          <article
            key={service.id}
            id={service.slug}
            className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="max-w-3xl">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#219EBC] bg-blue-50 px-3 py-1 rounded-full mb-2.5">
                  {service.pillarLabel}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                  {service.title}
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-3.5 py-2 rounded-full">
                  <Clock className="w-4 h-4 text-[#219EBC]" aria-hidden="true" />
                  <span>{service.turnaround}</span>
                </span>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Request Price Guide &amp; Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Tiers Grid */}
            <div className="p-6 sm:p-8 bg-[#F4FAFC]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {service.tiers.map((tier) => (
                  <div
                    key={tier.name}
                    className="bg-white rounded-xl p-5 border border-slate-200/80 flex flex-col"
                  >
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mb-2 flex items-start gap-2">
                      <CheckCircle2
                        className="w-5 h-5 text-[#FFB703] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{tier.name}</span>
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3 flex-1">
                      {tier.summary}
                    </p>
                    <p className="text-xs text-slate-700 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                      <span className="font-semibold text-[#219EBC]">Best for:</span>{" "}
                      {tier.bestFor}
                    </p>
                  </div>
                ))}
              </div>

              {service.note && (
                <div className="mt-5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-blue-50/70 border border-blue-100 rounded-xl px-4 py-3">
                  <Info className="w-4 h-4 text-[#219EBC] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{service.note}</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
