import { COMPANY_INFO, HOME_FAQS, SERVICE_CATALOG } from "@/lib/data/siteData";

export default function OrganizationJsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: COMPANY_INFO.name,
    url: COMPANY_INFO.domain,
    telephone: "+91-91681-26717",
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: [
      COMPANY_INFO.domain,
      COMPANY_INFO.googleReviewsUrl,
    ],
    description:
      "Websites, E-Commerce Stores, Custom Business Software, SEO/AEO/GEO, Social Media Management, Branding, Reels & Paid Ads in Pune.",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SK Softech Digital Services",
      itemListElement: SERVICE_CATALOG.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          url: `${COMPANY_INFO.domain}/services#${service.slug}`,
          areaServed: "India",
        },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
