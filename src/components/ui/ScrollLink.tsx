"use client";

import type { ComponentProps, MouseEvent } from "react";
import { scrollToHash } from "@/lib/scroll";

type ScrollLinkProps = ComponentProps<"a"> & { href: string };

/** In-page anchor that smooth-scrolls to its target without changing the URL hash. */
export function ScrollLink({ href, onClick, ...props }: ScrollLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (scrollToHash(href)) event.preventDefault();
  };

  return <a href={href} onClick={handleClick} {...props} />;
}
