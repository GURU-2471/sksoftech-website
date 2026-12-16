import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { getTestimonialsForSite } from "@/lib/data/siteData";

export const metadata: Metadata = {
  title: "Client Testimonials & Reviews",
  description: "Verified client trust, transparent delivery commitments, and Google Business Reviews for SK Softech & Digital Marketing.",
  alternates: { canonical: "/testimonials" },
};

export default async function TestimonialsPage() {
  const testimonials = await getTestimonialsForSite();
  return (
    <>
      <PageHeader
        title="Client Testimonials"
        subtitle="Honest feedback, verifiable Google Business Reviews, and transparent delivery commitments."
        breadcrumb="Testimonials"
      />
      <TestimonialsSection testimonials={testimonials} />
    </>
  );
}
