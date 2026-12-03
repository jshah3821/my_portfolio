import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  /** Bordered pill used for tech stacks and the skill cloud. */
  outline:
    "px-4 py-2 text-sm text-foreground/80 bg-foreground/5 border border-foreground/10 hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-300",
  /** Outline pill that grows on hover, used in the skill cloud. */
  cloud:
    "px-4 py-2 text-sm text-foreground/70 bg-foreground/5 border border-foreground/10 hover:border-primary/50 hover:text-primary hover:bg-primary/5 hover:scale-110 transition-all duration-300 cursor-default",
  /** Compact chip used inside cards. */
  subtle: "px-3 py-1 text-xs text-foreground/70 bg-foreground/5",
  /** Compact chip that highlights on hover. */
  "subtle-interactive":
    "px-3 py-1 text-xs text-foreground/70 bg-foreground/5 hover:bg-primary/10 hover:text-primary transition-colors",
};

type TagProps = {
  variant?: keyof typeof variants;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function Tag({ variant = "subtle", className, style, children }: TagProps) {
  return (
    <span className={cn("rounded-full", variants[variant], className)} style={style}>
      {children}
    </span>
  );
}

export function TagList({ tags, variant }: { tags: string[]; variant?: TagProps["variant"] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Tag key={tag} variant={variant}>
          {tag}
        </Tag>
      ))}
    </div>
  );
}
