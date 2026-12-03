import { Reveal } from "@/components/motion/Reveal";
import { RevealSection } from "@/components/motion/RevealSection";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { ContactContent } from "@/types/portfolio";
import { ContactForm } from "./ContactForm";

export function ContactSection({
  id,
  eyebrow,
  heading,
  description,
  details,
  socialsTitle,
  socials,
  availability,
  form,
}: ContactContent) {
  return (
    <RevealSection id={id} threshold={0.1} className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute bottom-0 left-1/2 h-150 w-150 -translate-x-1/2 rounded-full bg-primary/5 blur-[200px]" />
      </div>

      <Container className="relative z-10">
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal x={-2} delay={300} className="space-y-8">
            <div className="space-y-6">
              {details.map((detail) => (
                <a
                  key={detail.label}
                  href={detail.href}
                  className="group flex items-center gap-4 rounded-xl border border-foreground/5 bg-surface p-4 transition-all duration-300 hover:border-primary/30"
                >
                  <div className="rounded-lg bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                    <Icon name={detail.icon} className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-foreground/50">{detail.label}</div>
                    <div className="text-foreground transition-colors group-hover:text-primary">{detail.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div>
              <h3 className="mb-4 text-sm tracking-wider text-foreground/50 uppercase">{socialsTitle}</h3>
              <SocialLinks links={socials} variant="tile" />
            </div>

            <div className="inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-5 py-3">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
              </span>
              <span className="font-medium text-primary">{availability}</span>
            </div>
          </Reveal>

          <Reveal x={2} delay={400}>
            <div className="rounded-2xl border border-foreground/5 bg-surface p-6 sm:p-8">
              <ContactForm {...form} />
            </div>
          </Reveal>
        </div>
      </Container>
    </RevealSection>
  );
}
