import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import TeamSection from "@/components/sections/TeamSection";
import { getTeamForSite } from "@/lib/data/siteData";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the engineering, design, search, and creative delivery leads at SK Softech & Digital Marketing in Pune.",
  alternates: { canonical: "/team" },
};

export default async function TeamPage() {
  const team = await getTeamForSite();
  return (
    <>
      <PageHeader
        title="Our Team"
        subtitle="Dedicated engineers, designers, and digital marketers working together under one roof in Pune."
        breadcrumb="Team"
      />
      <TeamSection members={team} />
    </>
  );
}
