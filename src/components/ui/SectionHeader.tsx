import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import type { HighlightedText } from "@/types/portfolio";

type SectionHeaderProps = {
  eyebrow: string;
  heading: HighlightedText;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headingClassName?: string;
};

export function SectionHeader({
  eyebrow,
  heading,
  description,
  align = "center",
  className,
  headingClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-16", align === "center" && "text-center", className)}>
      <Reveal
        as="span"
        y={1}
        duration={600}
        className="mb-4 inline-block text-sm font-medium tracking-wider text-primary uppercase"
      >
        {eyebrow}
      </Reveal>
      <Reveal
        as="h2"
        y={1.5}
        delay={100}
        className={cn(
          "font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl",
          description && "mb-4",
          headingClassName,
        )}
      >
        {heading.text} <span className="text-gradient">{heading.highlight}</span>
      </Reveal>
      {description && (
        <Reveal
          as="p"
          y={1.5}
          delay={200}
          className={cn("max-w-2xl text-lg text-foreground/60", align === "center" && "mx-auto")}
        >
          {description}
        </Reveal>
      )}
    </div>
  );
}
