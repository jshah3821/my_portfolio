import { Footer } from "@/components/layout/Footer";
import { Navigation } from "@/components/layout/Navigation";
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/sections";
import { getPortfolioData } from "@/lib/portfolio";

/** Fails the build if anything on this page would require per-request rendering. */
export const ensureStatic = "navigation";

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <>
      <Navigation {...data.navigation} />
      <main>
        <HeroSection {...data.hero} />
        <AboutSection {...data.about} />
        <ProjectsSection {...data.projects} />
        <SkillsSection {...data.skills} />
        <ExperienceSection {...data.experience} />
        <ContactSection {...data.contact} />
      </main>
      <Footer {...data.footer} navigation={data.navigation} />
    </>
  );
}
