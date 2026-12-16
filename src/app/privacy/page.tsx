import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import { COMPANY_INFO } from "@/lib/data/siteData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SK Softech & Digital Marketing collects, protects, and uses enquiry data in compliance with the Indian DPDP Act.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        subtitle="Clear, plain-English data protection commitments under India's Digital Personal Data Protection (DPDP) Act."
        breadcrumb="Privacy Policy"
      />
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-slate-900">1. What Information We Collect</h2>
          <p>
            When you submit an enquiry on our website, we collect only the details you voluntarily
            provide: your name, email address, phone/WhatsApp number (optional), selected service,
            message, and your explicit consent timestamp.
          </p>

          <h2 className="font-display text-2xl font-bold text-slate-900">2. How We Use Your Data</h2>
          <p>
            We use your contact details strictly to respond to your enquiry, share our Service &amp;
            Price Guide, and prepare your requested project quotation. We never sell or rent your
            personal information to third parties.
          </p>

          <h2 className="font-display text-2xl font-bold text-slate-900">3. Data Storage &amp; Your Rights</h2>
          <p>
            Enquiries are stored securely in encrypted cloud PostgreSQL databases accessible only to
            authorized SK Softech administrators via signed, role-based sessions. You may request
            correction or deletion of your enquiry data at any time by emailing{" "}
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#219EBC] font-semibold underline">
              {COMPANY_INFO.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
