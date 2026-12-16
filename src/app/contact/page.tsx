import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact SK Softech & Digital Marketing in Pune for websites, e-commerce, software, SEO/AEO/GEO, social media, and our complete Service & Price Guide.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Share your requirement or request our full Service & Price Guide. We respond with a clear proposal within 1 business day."
        breadcrumb="Contact"
      />
      <ContactSection />
    </>
  );
}
