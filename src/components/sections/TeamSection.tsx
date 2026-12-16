"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Mail, Linkedin } from "lucide-react";
import { COMPANY_INFO, type TeamMemberItem } from "@/lib/data/siteData";

export default function TeamSection({ members }: { members: TeamMemberItem[] }) {
  const [startIndex, setStartIndex] = useState(0);

  const prev = () => setStartIndex((i) => (i - 1 + members.length) % members.length);
  const next = () => setStartIndex((i) => (i + 1) % members.length);

  const ordered = members.map((_, offset) => members[(startIndex + offset) % members.length]);

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
              Our Team
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Meet Our Core Delivery Specialists
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous team member"
              className="w-11 h-11 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white transition-colors inline-flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next team member"
              className="w-11 h-11 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white transition-colors inline-flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {ordered.map((member) => (
            <article
              key={member.name}
              className="group bg-[#F4F6FA] rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-shadow flex flex-col"
            >
              {/* Top Ocean Chevron */}
              <div className="relative h-28 bg-[#219EBC] team-chevron" />

              {/* Overlapping Double-Bordered Circular Avatar */}
              <div className="-mt-16 flex justify-center relative z-10">
                <div className="w-28 h-28 rounded-full bg-[#023047] text-[#FFB703] font-display text-2xl font-bold flex items-center justify-center ring-[6px] ring-white shadow-lg transition-transform duration-300 group-hover:scale-105">
                  {member.initials}
                </div>
              </div>

              <div className="p-6 text-center flex-1 flex flex-col">
                <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#219EBC] mb-3">
                  {member.designation}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">
                  {member.bio}
                </p>

                <div className="flex items-center justify-center gap-2.5">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    aria-label={`Email ${member.name}`}
                    className="w-10 h-10 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white transition-colors inline-flex items-center justify-center"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} LinkedIn`}
                    className="w-10 h-10 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white transition-colors inline-flex items-center justify-center"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
