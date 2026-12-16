import HeroCarousel from "@/components/sections/HeroCarousel";
import StatsSection from "@/components/sections/StatsSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import BlogSection from "@/components/sections/BlogSection";
import TeamSection from "@/components/sections/TeamSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";
import {
  getBlogPostsForSite,
  getProjectsForSite,
  getTeamForSite,
  getTestimonialsForSite,
} from "@/lib/data/siteData";

export const revalidate = 60;

export default async function HomePage() {
  const [projects, posts, team, testimonials] = await Promise.all([
    getProjectsForSite(),
    getBlogPostsForSite(),
    getTeamForSite(),
    getTestimonialsForSite(),
  ]);

  return (
    <>
      <HeroCarousel />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection projects={projects} />
      <BlogSection posts={posts} />
      <TeamSection members={team} />
      <TestimonialsSection testimonials={testimonials} />
      <FaqSection />
      <ContactSection />
    </>
  );
}
