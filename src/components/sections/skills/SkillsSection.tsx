import { Reveal } from "@/components/motion/Reveal";
import { RevealSection } from "@/components/motion/RevealSection";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import type { Skill, SkillsContent } from "@/types/portfolio";
import { SkillBar } from "./SkillBar";

/** Scales the skill-cloud font size with proficiency (0.875rem at level 65). */
const cloudFontSize = (level: Skill["level"]) => `${0.875 + ((level - 65) / 100) * 0.25}rem`;

export function SkillsSection({ id, eyebrow, heading, description, categories, items }: SkillsContent) {
  return (
    <RevealSection id={id} threshold={0.2} className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute top-1/2 left-1/2 h-200 w-200 -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-0 rounded-full border border-foreground/5" />
          <div className="absolute inset-12 rounded-full border border-foreground/5" />
          <div className="absolute inset-24 rounded-full border border-foreground/5" />
          <div className="absolute inset-36 rounded-full border border-primary/10" />
        </div>
      </div>

      <Container className="relative z-10">
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal
              key={category}
              y={2}
              delay={300 + index * 100}
              className="rounded-2xl border border-foreground/5 bg-surface/50 p-6 backdrop-blur-sm"
            >
              <h3 className="mb-6 flex items-center gap-2 font-display text-lg text-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {category}
              </h3>
              <div className="space-y-4">
                {items
                  .filter((skill) => skill.category === category)
                  .map((skill, skillIndex) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} index={skillIndex} />
                  ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal y={2} delay={700} className="mt-16 flex flex-wrap justify-center gap-3">
          {items.map((skill) => (
            <Tag
              key={skill.name}
              variant="cloud"
              style={{ fontSize: cloudFontSize(skill.level) }}
            >
              {skill.name}
            </Tag>
          ))}
        </Reveal>
      </Container>
    </RevealSection>
  );
}
