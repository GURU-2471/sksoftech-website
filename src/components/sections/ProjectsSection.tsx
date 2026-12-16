import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IndustryProjectItem } from "@/lib/data/siteData";
import { assetPath } from "@/lib/assetPath";

export default function ProjectsSection({
  projects,
}: {
  projects: IndustryProjectItem[];
}) {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="font-display text-[#219EBC] font-semibold uppercase tracking-wider text-sm mb-2">
            Our Solutions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-3">
            Industry Solutions Built for Real Businesses
          </h2>
          <p className="text-slate-600 text-base">
            Explore how we tailor websites, online stores, software, and growth campaigns for
            different business types.
          </p>
        </div>

        {/* 3x2 Corner-Accent Frame Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.slice(0, 6).map((project) => (
            <div key={project.slug} className="project-frame group p-2.5">
              <div className="relative z-10 rounded-xl overflow-hidden bg-white shadow-lg border border-slate-100">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={assetPath(project.image)}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Desktop Hover Badge */}
                  <div className="hidden md:flex absolute inset-0 bg-[#023047]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center p-5">
                    <Link
                      href={`/projects#${project.slug}`}
                      className="bg-[#219EBC] text-white text-center px-6 py-4 rounded-xl shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      <p className="font-display text-lg font-bold text-[#FFB703]">
                        {project.title}
                      </p>
                      <p className="text-xs text-blue-100 mt-1">{project.category}</p>
                    </Link>
                  </div>
                </div>

                {/* Always-Readable Caption Strip (especially crisp on mobile!) */}
                <div className="p-4 sm:p-5 bg-white flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#219EBC]">
                      {project.category}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {project.title}
                    </h3>
                  </div>
                  <Link
                    href={`/projects#${project.slug}`}
                    aria-label={`View ${project.title}`}
                    className="w-11 h-11 rounded-full bg-slate-100 hover:bg-[#FFB703] text-[#219EBC] hover:text-[#023047] inline-flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="min-h-[48px] px-8 py-3 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white font-semibold text-base transition-colors inline-flex items-center gap-2 shadow-md"
          >
            <span>Explore All Solutions</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
