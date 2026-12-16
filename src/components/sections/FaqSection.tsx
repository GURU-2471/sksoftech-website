import { ChevronDown } from "lucide-react";
import { HOME_FAQS } from "@/lib/data/siteData";

export default function FaqSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
            Common Questions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Clear Answers Before You Start
          </h2>
        </div>

        <div className="space-y-3.5">
          {HOME_FAQS.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="group rounded-2xl border border-slate-200 bg-[#F4FAFC] open:bg-white open:shadow-md transition-all"
            >
              <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 min-h-[56px] cursor-pointer list-none font-display font-semibold text-slate-900 text-base sm:text-lg">
                <span>{faq.question}</span>
                <ChevronDown
                  className="w-5 h-5 text-[#219EBC] shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 sm:px-6 pb-5 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-3">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
