import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { getCurrentYear } from "@/lib/portfolio";
import type { FooterContent, NavigationContent } from "@/types/portfolio";

type FooterProps = FooterContent & {
  navigation: NavigationContent;
};

export async function Footer({ name, role, copyright, craftedWith, navigation }: FooterProps) {
  const year = await getCurrentYear();

  return (
    <footer className="relative border-t border-foreground/5 bg-background py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <ScrollLink
              href={navigation.brandHref}
              className="font-display text-2xl text-foreground transition-colors hover:text-primary"
            >
              {name}
            </ScrollLink>
            <p className="mt-1 text-sm text-foreground/50">{role}</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            {navigation.links.map((link) => (
              <ScrollLink
                key={link.label}
                href={link.href}
                className="group relative text-sm text-foreground/60 transition-colors hover:text-primary"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </ScrollLink>
            ))}
          </nav>

          <div className="text-center md:text-right">
            <p className="text-sm text-foreground/40">
              © {year} {copyright}
            </p>
            <p className="mt-1 flex items-center justify-center gap-1 text-xs text-foreground/30 md:justify-end">
              {craftedWith.before}{" "}
              <Icon name="heart" className="h-3 w-3 fill-primary text-primary" />{" "}
              {craftedWith.after}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
