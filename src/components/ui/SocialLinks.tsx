import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { IconLink } from "@/types/portfolio";

const variants = {
  round: {
    list: "gap-4",
    link: "p-3 rounded-full border border-foreground/10 text-foreground/60 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300",
    iconSize: 20,
  },
  tile: {
    list: "gap-3",
    link: "p-4 bg-surface border border-foreground/5 rounded-xl text-foreground/60 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 hover:scale-110",
    iconSize: 20,
  },
};

type SocialLinksProps = {
  links: IconLink[];
  variant?: keyof typeof variants;
  className?: string;
};

export function SocialLinks({ links, variant = "round", className }: SocialLinksProps) {
  const styles = variants[variant];

  return (
    <div className={cn("flex", styles.list, className)}>
      {links.map((link) => {
        const external = /^https?:\/\//.test(link.href);
        return (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.label}
            className={styles.link}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <Icon name={link.icon} size={styles.iconSize} />
          </a>
        );
      })}
    </div>
  );
}
