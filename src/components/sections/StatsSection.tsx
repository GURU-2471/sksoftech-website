"use client";

import { useEffect, useRef, useState } from "react";
import { VERIFIED_STATS } from "@/lib/data/siteData";

function CounterNumber({ target, suffix }: { target: number; suffix: string }) {
  const [display, setDisplay] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.max(1, Math.round(target * eased)));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl font-bold text-[#FFB703] shrink-0">
      {display}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section aria-label="Verified company metrics" className="bg-[#023047] py-10 sm:py-12 border-t border-[#8ECAE6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {VERIFIED_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 bg-white/5 rounded-2xl px-5 py-4 border border-[#8ECAE6]/25"
            >
              <CounterNumber target={stat.value} suffix={stat.suffix} />
              <p className="font-display text-sm sm:text-base font-semibold text-[#EAF6FB] leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
