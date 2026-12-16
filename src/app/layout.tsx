import type { Metadata } from "next";
import { Inter, Saira } from "next/font/google";
import "./globals.css";
import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OrganizationJsonLd from "@/components/seo/JsonLd";
import { COMPANY_INFO } from "@/lib/data/siteData";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const saira = Saira({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-saira",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.domain),
  title: {
    default: "SK Softech & Digital Marketing | Web, Software & Digital Growth Partner in Pune",
    template: "%s | SK Softech & Digital Marketing",
  },
  description:
    "SK Softech & Digital Marketing in Pune builds fast business websites, e-commerce stores, custom software, SEO/AEO/GEO, social media, reels, and Google & Meta Ads for businesses of every size.",
  keywords: [
    "SK Softech Digital Marketing",
    "Website Development Pune",
    "E-Commerce Website Pune",
    "Software Development Pune",
    "SEO AEO GEO Services India",
    "Digital Marketing Agency Pune",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY_INFO.domain,
    siteName: COMPANY_INFO.name,
    title: "SK Softech & Digital Marketing — Your Digital Growth Partner",
    description:
      "Websites, E-Commerce, Custom Software, SEO/AEO/GEO, Social Media, Branding & Ads built clearly for growing businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SK Softech & Digital Marketing — Your Digital Growth Partner",
    description:
      "Websites, E-Commerce, Custom Software, SEO/AEO/GEO, Social Media, Branding & Ads in Pune.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${saira.variable}`}>
      <body className="font-sans bg-white text-slate-900 antialiased flex min-h-screen flex-col overflow-x-hidden">
        <OrganizationJsonLd />
        <Topbar />
        <Navbar />
        <main className="flex-1 w-full max-w-full overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
