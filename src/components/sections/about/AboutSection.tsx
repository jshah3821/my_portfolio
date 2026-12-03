import { Reveal } from "@/components/motion/Reveal";
import { RevealSection } from "@/components/motion/RevealSection";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import type { AboutContent } from "@/types/portfolio";
import { StatCard } from "./StatCard";

export function AboutSection({
  id,
  eyebrow,
  heading,
  paragraphs,
  techStackTitle,
  techStack,
  stats,
}: AboutContent) {
  return (
    <RevealSection id={id} threshold={0.2} className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="absolute top-0 right-0 h-full w-1/2 bg-linear-to-l from-primary/5 to-transparent opacity-50" />

      <Container className="relative z-10">
        <SectionHeader eyebrow={eyebrow} heading={heading} align="left" headingClassName="max-w-3xl" />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6">
            {paragraphs.map((paragraph, index) => (
              <Reveal
                key={index}
                as="p"
                y={1.5}
                delay={200 + index * 100}
                className="text-lg leading-relaxed text-foreground/70"
              >
                {paragraph}
              </Reveal>
            ))}

            <Reveal y={1.5} delay={200 + paragraphs.length * 100} className="pt-4">
              <h3 className="mb-4 text-sm tracking-wider text-foreground/40 uppercase">{techStackTitle}</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <Tag key={tech} variant="outline">
                    {tech}
                  </Tag>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} y={2} delay={400 + index * 100}>
                <StatCard {...stat} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative mt-20 h-px overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-0 bg-linear-to-r from-primary via-primary-dark to-transparent transition-all delay-700 duration-1000 inview:w-full" />
        </div>
      </Container>
    </RevealSection>
  );
}
