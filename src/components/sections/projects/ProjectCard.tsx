import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/Tag";
import type { IconName } from "@/components/ui/icons";
import type { Project } from "@/types/portfolio";

type ProjectCardProps = Project & {
  viewProjectLabel: string;
  viewCodeLabel: string;
};

export function ProjectCard({
  title,
  category,
  description,
  image,
  tags,
  link,
  github,
  viewProjectLabel,
  viewCodeLabel,
}: ProjectCardProps) {
  const actions = [
    link && { href: link, label: viewProjectLabel, icon: "external-link" as IconName },
    github && { href: github, label: viewCodeLabel, icon: "github" as IconName },
  ].filter((action) => !!action);

  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-foreground/5 bg-surface">
      <div className="relative h-64 overflow-hidden sm:h-72">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1280px) 608px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/50 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center gap-4 bg-primary/10 opacity-0 backdrop-blur-sm transition-all duration-500 group-focus-within:opacity-100 group-hover:opacity-100">
          {actions.map((action) => (
            <a
              key={action.href}
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={action.label}
              className="rounded-full bg-foreground p-3 text-background transition-transform hover:scale-110"
            >
              <Icon name={action.icon} size={20} />
            </a>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div className="mb-2 text-sm font-medium text-primary">{category}</div>
        <h3 className="mb-3 font-display text-2xl text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-foreground/60">{description}</p>
        <TagList tags={tags} />
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-primary/0 transition-all duration-500 group-hover:border-primary/30" />
    </article>
  );
}
