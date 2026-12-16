import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import AboutSection from "@/components/sections/AboutSection";
import StatsSection from "@/components/sections/StatsSection";
import TeamSection from "@/components/sections/TeamSection";
import { COMMERCIAL_TERMS, getTeamForSite } from "@/lib/data/siteData";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SK Softech & Digital Marketing in Pune—our transparent 4-step delivery process, core team, and client-first commitments.",
  alternates: { canonical: "/about" },
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand Your Business Goal",
    desc: "We listen in plain English—whether you want enquiries, online orders, social media reach, or billing automation.",
  },
  {
    step: "02",
    title: "Written Scope & 1-Day Proposal",
    desc: "You receive a clear breakdown of deliverables, timeline, and transparent terms within 1 business day.",
  },
  {
    step: "03",
    title: "Mobile-First Build & Review",
    desc: "We design and build for both mobile and desktop, sharing live previews so you can review every detail.",
  },
  {
    step: "04",
    title: "Launch, Ownership & Growth",
    desc: "You get 100% ownership of your code, domain, and creatives, with optional ongoing maintenance and marketing.",
  },
];

export default async function AboutPage() {
  const team = await getTeamForSite();

  return (
    <>
      <PageHeader
        title="About SK Softech"
        subtitle="Your Digital Growth Partner in Pune — practical websites, custom software, and honest digital marketing for businesses of every size."
        breadcrumb="About"
      />
      <StatsSection />
      <AboutSection />

      {/* 4-Step Process */}
      <section className="py-16 sm:py-20 bg-[#F4FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
              How We Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Simple, Transparent 4-Step Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <span className="font-display text-3xl font-bold text-[#FFB703]">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 mt-3 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection members={team} />

      {/* Honest Commercial Terms Summary */}
      <section className="py-14 bg-[#023047] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center mb-8">
            Our Honest Commercial Commitments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COMMERCIAL_TERMS.map((term) => (
              <div
                key={term}
                className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-slate-200"
              >
                <CheckCircle2 className="w-5 h-5 text-[#FFB703] shrink-0 mt-0.5" />
                <span>{term}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
