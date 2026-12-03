import { Reveal } from "@/components/motion/Reveal";
import { RevealSection } from "@/components/motion/RevealSection";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ProjectsContent } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection({
  id,
  eyebrow,
  heading,
  description,
  items,
  viewProjectLabel,
  viewCodeLabel,
}: ProjectsContent) {
  return (
    <RevealSection id={id} threshold={0.1} className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute top-1/3 left-0 h-96 w-96 rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute right-0 bottom-1/3 h-80 w-80 rounded-full bg-primary/3 blur-[120px]" />
      </div>

      <Container className="relative z-10">
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {items.map((project, index) => (
            <Reveal key={project.title} y={3} delay={200 + index * 150}>
              <ProjectCard {...project} viewProjectLabel={viewProjectLabel} viewCodeLabel={viewCodeLabel} />
            </Reveal>
          ))}
        </div>
      </Container>
    </RevealSection>
  );
}
