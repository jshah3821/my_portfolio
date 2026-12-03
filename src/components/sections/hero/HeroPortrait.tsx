import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import type { FloatingStat, HeroContent } from "@/types/portfolio";

const statPlacement: Record<FloatingStat["position"], { className: string; delay: number }> = {
  "bottom-left": { className: "-bottom-4 -left-4 sm:-left-8", delay: 800 },
  "top-right": { className: "-top-4 -right-4 sm:-right-8", delay: 900 },
};

type HeroPortraitProps = Pick<HeroContent, "portrait" | "floatingStats">;

export function HeroPortrait({ portrait, floatingStats }: HeroPortraitProps) {
  return (
    <div className="relative">
      <div
        className="absolute -inset-3 animate-rotate-gradient rounded-2xl bg-linear-to-r from-primary via-primary-dark to-primary opacity-50"
        aria-hidden
      />
      <div className="relative h-80 w-72 overflow-hidden rounded-2xl bg-surface sm:h-96 sm:w-80 lg:h-112 lg:w-96">
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          preload
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 288px"
          className="object-contain"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {floatingStats.map((stat) => {
        const placement = statPlacement[stat.position];
        return (
          <Reveal
            key={stat.label}
            trigger="load"
            y={1}
            delay={placement.delay}
            className={cn(
              "absolute rounded-xl border border-foreground/10 bg-surface px-4 py-3 shadow-xl",
              placement.className,
            )}
          >
            <div className="font-display text-2xl font-bold tracking-tight text-primary">{stat.value}</div>
            <div className="text-xs text-foreground/60">{stat.label}</div>
          </Reveal>
        );
      })}
    </div>
  );
}
