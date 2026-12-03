import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { HeroContent } from "@/types/portfolio";
import { HeroBackground } from "./HeroBackground";
import { HeroPortrait } from "./HeroPortrait";

export function HeroSection({
  id,
  badge,
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  socials,
  portrait,
  floatingStats,
  scrollHint,
}: HeroContent) {
  return (
    <section id={id} className="relative flex min-h-screen items-center overflow-hidden bg-background">
      <HeroBackground />

      <Container className="relative z-10 py-20">
        <div className="grid min-h-[calc(100vh-10rem)] items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <Reveal
              trigger="load"
              y={1}
              delay={100}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="text-sm font-medium text-primary">{badge}</span>
            </Reveal>

            <h1 className="mb-6 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
              <Reveal as="span" trigger="load" y={2} delay={200} className="block text-foreground">
                {title.text}
              </Reveal>
              <Reveal as="span" trigger="load" y={2} delay={300} className="block text-gradient">
                {title.highlight}
              </Reveal>
            </h1>

            <Reveal
              as="p"
              trigger="load"
              y={1.5}
              delay={400}
              className="mb-4 text-xl font-light text-foreground/80 sm:text-2xl"
            >
              {subtitle}
            </Reveal>

            <Reveal
              as="p"
              trigger="load"
              y={1.5}
              delay={500}
              className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-foreground/60 sm:text-lg lg:mx-0"
            >
              {description}
            </Reveal>

            <Reveal
              trigger="load"
              y={1.5}
              delay={600}
              className="mb-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <ScrollLink
                href={primaryCta.href}
                className="group relative overflow-hidden rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {primaryCta.label}
                  <Icon name="arrow-down" size={18} className="transition-transform group-hover:translate-y-1" />
                </span>
                <span className="absolute inset-0 bg-linear-to-r from-primary to-primary-dark opacity-0 transition-opacity group-hover:opacity-100" />
              </ScrollLink>
              <ScrollLink
                href={secondaryCta.href}
                className="rounded-full border border-foreground/20 px-8 py-4 text-center font-medium text-foreground transition-all duration-300 hover:border-foreground/40 hover:bg-foreground/5"
              >
                {secondaryCta.label}
              </ScrollLink>
            </Reveal>

            <Reveal trigger="load" y={1.5} delay={700}>
              <SocialLinks links={socials} className="justify-center lg:justify-start" />
            </Reveal>
          </div>

          <Reveal
            trigger="load"
            x={3}
            delay={400}
            duration={1000}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <HeroPortrait portrait={portrait} floatingStats={floatingStats} />
          </Reveal>
        </div>
      </Container>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-xs text-foreground/40">{scrollHint}</span>
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-foreground/20 pt-2">
          <div className="h-3 w-1.5 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
}
