import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  as?: ElementType;
  /** "inview" waits for the parent <RevealSection>; "load" plays on first paint. */
  trigger?: "inview" | "load";
  /** Starting offset, in rem (positive = from below / from the right). */
  x?: number;
  y?: number;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export function Reveal({
  as: Component = "div",
  trigger = "inview",
  x = 0,
  y = 0,
  delay = 0,
  duration = 700,
  className,
  style,
  children,
}: RevealProps) {
  const vars = {
    "--reveal-x": `${x}rem`,
    "--reveal-y": `${y}rem`,
    "--reveal-delay": `${delay}ms`,
    "--reveal-duration": `${duration}ms`,
  } as CSSProperties;

  return (
    <Component
      className={cn(trigger === "load" ? "reveal-on-load" : "reveal", className)}
      style={{ ...vars, ...style }}
    >
      {children}
    </Component>
  );
}
