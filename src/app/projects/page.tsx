import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { getProjectsForSite } from "@/lib/data/siteData";
import { assetPath } from "@/lib/assetPath";

export const metadata: Metadata = {
  title: "Industry Solutions & Projects",
  description:
    "Explore tailored website, e-commerce, software, and digital marketing solutions built by SK Softech for clinics, retail stores, real estate, restaurants, and growing SMBs.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjectsForSite();

  return (
    <>
      <PageHeader
        title="Industry Solutions & Projects"
        subtitle="See how SK Softech designs practical websites, online stores, software, and growth campaigns for real business categories."
        breadcrumb="Projects"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {projects.map((project, idx) => (
            <article
              key={project.slug}
              id={project.slug}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F4FAFC] rounded-2xl p-6 sm:p-8 border border-slate-200/80"
            >
              <div
                className={`lg:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden shadow-md ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={assetPath(project.image)}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#219EBC] bg-blue-100/70 px-3 py-1 rounded-full mb-3">
                  {project.category} &bull; {project.industry}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                  {project.title}
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-5">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2.5 mb-6">
                  {project.deliverables.map((d) => (
                    <span
                      key={d}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-white border border-slate-200 text-slate-800 px-3.5 py-1.5 rounded-full"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
                      <span>{d}</span>
                    </span>
                  ))}
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(project.title)}`}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#219EBC] hover:bg-[#FFB703] text-white hover:text-[#023047] font-semibold text-sm transition-colors inline-flex items-center gap-2"
                >
                  <span>Request Similar Solution</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
