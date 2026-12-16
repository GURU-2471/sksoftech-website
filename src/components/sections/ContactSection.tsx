"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { COMPANY_INFO, SERVICE_CATALOG } from "@/lib/data/siteData";

export default function ContactSection({
  defaultService = "",
}: {
  defaultService?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(() => {
    if (defaultService) return defaultService;
    if (typeof window !== "undefined") {
      return new URLSearchParams(window.location.search).get("service") || "";
    }
    return "";
  });
  const [message, setMessage] = useState("");
  const [consentGiven, setConsentGiven] = useState(false); // Never pre-checked (DPDP compliance)
  const [websiteHp, setWebsiteHp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!consentGiven) {
      setStatus({
        type: "error",
        text: "Please tick the consent box so we can contact you regarding your enquiry.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: service || "General Inquiry",
          message,
          consentGiven,
          website_hp: websiteHp,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus({ type: "success", text: data.message });
        setName("");
        setEmail("");
        setPhone("");
        setService("");
        setMessage("");
        setConsentGiven(false);
      } else {
        setStatus({
          type: "error",
          text: data.message || "Could not submit your enquiry. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: `Network issue. Please call or WhatsApp ${COMPANY_INFO.phoneDisplay}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F4FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Contact Us For Any Query or Proposal
          </h2>
          <p className="text-slate-600 text-base">
            {COMPANY_INFO.sla}. Request our full Service &amp; Price Guide or a tailored project quote.
          </p>
        </div>

        {/* 3 Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
            <span className="w-14 h-14 rounded-full bg-[#FFB703] text-[#023047] inline-flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#219EBC]">
                Address
              </p>
              <p className="font-display text-lg font-bold text-slate-900">
                {COMPANY_INFO.location}
              </p>
            </div>
          </div>

          <a
            href={COMPANY_INFO.phoneHref}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:border-[#219EBC] transition-colors flex items-center gap-4"
          >
            <span className="w-14 h-14 rounded-full bg-[#FFB703] text-[#023047] inline-flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#219EBC]">
                Call Us
              </p>
              <p className="font-display text-lg font-bold text-slate-900">
                {COMPANY_INFO.phoneDisplay}
              </p>
            </div>
          </a>

          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:border-[#219EBC] transition-colors flex items-center gap-4"
          >
            <span className="w-14 h-14 rounded-full bg-[#FFB703] text-[#023047] inline-flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#219EBC]">
                Email Us
              </p>
              <p className="font-display text-base sm:text-lg font-bold text-slate-900 break-all">
                {COMPANY_INFO.email}
              </p>
            </div>
          </a>
        </div>

        {/* 2-Column Navy/Ocean Container: Pune Map + Real Working Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-[#219EBC] p-4 sm:p-5 rounded-2xl shadow-lg flex flex-col">
            <iframe
              title="SK Softech Location — Pune, Maharashtra"
              src="https://www.google.com/maps?q=Pune,Maharashtra,India&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[320px] lg:h-full min-h-[320px] rounded-xl border-0 bg-white"
            />
          </div>

          <div className="lg:col-span-7 bg-[#023047] p-5 sm:p-8 rounded-2xl shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Hidden Honeypot */}
              <input
                type="text"
                name="website_hp"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-transparent focus:border-[#219EBC] focus:outline-none text-sm sm:text-base"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email *"
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-transparent focus:border-[#219EBC] focus:outline-none text-sm sm:text-base"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="sr-only">
                    Phone or WhatsApp Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number"
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-transparent focus:border-[#219EBC] focus:outline-none text-sm sm:text-base"
                  />
                </div>
                <div>
                  <label htmlFor="contact-service" className="sr-only">
                    Select Service
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white text-slate-900 border border-transparent focus:border-[#219EBC] focus:outline-none text-sm sm:text-base"
                  >
                    <option value="">Select a Service (Optional)</option>
                    {SERVICE_CATALOG.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Request Full Service & Price Guide PDF">
                      Request Full Service &amp; Price Guide PDF
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Your Requirement
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your business and what you want to build or grow... *"
                  className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-transparent focus:border-[#219EBC] focus:outline-none text-sm sm:text-base"
                />
              </div>

              {/* Affirmative DPDP Opt-In Consent (Unchecked by default) */}
              <label className="flex items-start gap-3 text-xs sm:text-sm text-[#EAF6FB] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-0.5 w-5 h-5 rounded accent-[#FFB703] shrink-0"
                />
                <span>
                  I agree to SK Softech contacting me regarding this enquiry in line with the{" "}
                  <Link href="/privacy" className="underline font-semibold text-[#FFB703] hover:text-[#FB8500]">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {status && (
                <div
                  role="alert"
                  className={`rounded-xl px-4 py-3 text-sm font-medium flex items-start gap-2.5 ${
                    status.type === "success"
                      ? "bg-white text-emerald-800 border border-emerald-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto min-h-[50px] px-9 py-3 rounded-full bg-[#FFB703] hover:bg-[#FB8500] disabled:opacity-60 text-[#023047] font-semibold text-base transition-colors inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
