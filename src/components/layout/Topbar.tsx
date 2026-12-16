import { Mail, MapPin, Globe, Instagram, Linkedin, Facebook } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data/siteData";

export default function Topbar() {
  return (
    <div className="hidden md:block bg-[#023047] text-slate-200 text-sm border-b border-[#8ECAE6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[#EAF6FB] truncate">
            <MapPin className="w-3.5 h-3.5 text-[#FFB703] shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.location}</span>
          </span>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-[#EAF6FB] hover:text-[#FFB703] transition-colors truncate"
          >
            <Mail className="w-3.5 h-3.5 text-[#FFB703] shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.email}</span>
          </a>
        </div>

        <p className="hidden lg:block text-xs font-medium text-[#8ECAE6] tracking-wide truncate">
          Note: We help businesses grow online with websites, software &amp; digital marketing
        </p>

        <div className="flex items-center gap-2 shrink-0">
          {[
            { label: "Website", href: COMPANY_INFO.domain, icon: Globe },
            { label: "Instagram", href: "https://instagram.com", icon: Instagram },
            { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
            { label: "Facebook", href: "https://facebook.com", icon: Facebook },
          ].map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`SK Softech on ${label}`}
              className="w-7 h-7 rounded-full bg-white text-[#023047] hover:bg-[#FFB703] hover:text-[#023047] transition-colors inline-flex items-center justify-center"
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
