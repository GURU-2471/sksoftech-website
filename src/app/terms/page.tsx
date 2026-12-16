import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import { COMMERCIAL_TERMS, COMPANY_INFO } from "@/lib/data/siteData";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Commercial scope, payment milestones, and ethical marketing terms of SK Softech & Digital Marketing.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        subtitle="Straightforward project scope, billing, and ownership terms for all SK Softech clients."
        breadcrumb="Terms & Conditions"
      />
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-slate-700 text-sm sm:text-base leading-relaxed">
          <ul className="list-disc pl-6 space-y-3">
            {COMMERCIAL_TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
          <p className="pt-4 text-sm text-slate-500">
            Jurisdiction: Pune, Maharashtra, India. Questions? Contact{" "}
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#219EBC] font-semibold underline">
              {COMPANY_INFO.email}
            </a>{" "}
            or call {COMPANY_INFO.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}
