import { Reveal } from "@/components/motion/Reveal";
import { RevealSection } from "@/components/motion/RevealSection";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ExperienceContent } from "@/types/portfolio";
import { TimelineItem } from "./TimelineItem";

export function ExperienceSection({ id, eyebrow, heading, description, typeLabels, items }: ExperienceContent) {
  return (
    <RevealSection id={id} threshold={0.1} className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-primary/3 blur-[120px]" />
      </div>

      <Container size="narrow" className="relative z-10">
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-4 w-px origin-top scale-y-0 bg-foreground/10 opacity-0 transition-all delay-300 duration-1000 inview:scale-y-100 inview:opacity-100 sm:left-8" />

          <div className="space-y-12">
            {items.map((item, index) => (
              <Reveal key={item.title} x={2} delay={400 + index * 200} className="relative pl-12 sm:pl-20">
                <TimelineItem {...item} typeLabel={typeLabels[item.type]} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </RevealSection>
  );
}
