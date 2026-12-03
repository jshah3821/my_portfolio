"use client";

import { useEffect, useState, type RefObject } from "react";

type Options = {
  /** Fraction of the element that must be visible. Capped for elements taller than the viewport. */
  threshold?: number;
  once?: boolean;
};

export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { threshold = 0.2, once = true }: Options = {},
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const height = element.getBoundingClientRect().height || 1;
    const reachableThreshold = Math.min(threshold, (window.innerHeight / height) * 0.5);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: reachableThreshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold, once]);

  return inView;
}
