"use client";

import { useEffect, useState } from "react";
import { useSectionInView } from "@/components/motion/RevealSection";
import type { Skill } from "@/types/portfolio";

const FILL_DELAY_MS = 800;

type SkillBarProps = Pick<Skill, "name" | "level"> & {
  index: number;
};

export function SkillBar({ name, level, index }: SkillBarProps) {
  const inView = useSectionInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(() => setValue(level), FILL_DELAY_MS);
    return () => clearTimeout(timer);
  }, [inView, level]);

  return (
    <div className="group">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-foreground/80 transition-colors group-hover:text-primary">{name}</span>
        <span className="text-sm text-foreground/50">{value}%</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-foreground/10"
        role="progressbar"
        aria-label={name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-primary to-primary-dark transition-all duration-1000 ease-out"
          style={{ width: `${value}%`, transitionDelay: `${index * 100}ms` }}
        />
      </div>
    </div>
  );
}
