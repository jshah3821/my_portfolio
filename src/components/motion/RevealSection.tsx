"use client";

import { createContext, use, useRef, type ComponentProps } from "react";
import { useInView } from "@/hooks/useInView";

const InViewContext = createContext(false);

/** Whether the closest <RevealSection> has entered the viewport. */
export function useSectionInView(): boolean {
  return use(InViewContext);
}

type RevealSectionProps = ComponentProps<"section"> & {
  threshold?: number;
};

/**
 * A <section> that sets `data-inview="true"` the first time it scrolls into view.
 * Descendants animate through the `reveal` utility / `inview:` variant, or read
 * the state with `useSectionInView()`.
 */
export function RevealSection({ threshold = 0.2, children, ...props }: RevealSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { threshold });

  return (
    <InViewContext value={inView}>
      <section ref={ref} data-inview={inView} {...props}>
        {children}
      </section>
    </InViewContext>
  );
}
