"use client";

import { useEffect, useState } from "react";

type ScrollState = {
  /** True while scrolling down past `hideAfter` px. */
  hidden: boolean;
  /** True once the page has scrolled past `solidAfter` px. */
  scrolled: boolean;
};

export function useScrollState({ hideAfter = 100, solidAfter = 50 } = {}): ScrollState {
  const [state, setState] = useState<ScrollState>({ hidden: false, scrolled: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const hidden = y > lastY && y > hideAfter;
      const scrolled = y > solidAfter;
      lastY = y;
      setState((prev) =>
        prev.hidden === hidden && prev.scrolled === scrolled ? prev : { hidden, scrolled },
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [hideAfter, solidAfter]);

  return state;
}
