"use client";

import { useEffect, useState } from "react";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { ScrollLink } from "@/components/ui/ScrollLink";
import { useScrollState } from "@/hooks/useScrollState";
import { cn } from "@/lib/cn";
import type { NavigationContent } from "@/types/portfolio";

export function Navigation({
  brand,
  brandHref,
  links,
  cta,
  menuToggleLabel,
}: NavigationContent) {
  const { hidden, scrolled } = useScrollState();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) =>
      event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <ScrollProgress />
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          hidden ? "-translate-y-full" : "translate-y-0",
          scrolled
            ? "border-b border-foreground/5 bg-background/80 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between md:h-20">
            <ScrollLink href={brandHref} className="group relative">
              <span className="font-display text-xl text-foreground transition-colors duration-300 group-hover:text-primary md:text-2xl">
                {brand}
              </span>
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </ScrollLink>

            <div className="hidden items-center gap-1 md:flex">
              {links.map((link) => (
                <ScrollLink
                  key={link.label}
                  href={link.href}
                  className="group relative px-4 py-2 text-sm text-foreground/70 transition-colors duration-300 hover:text-foreground"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-primary transition-all duration-300 group-hover:w-1/2" />
                </ScrollLink>
              ))}
            </div>

            <ScrollLink
              href={cta.href}
              className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:scale-105 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 md:flex"
            >
              {cta.label}
            </ScrollLink>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="p-2 text-foreground transition-colors hover:text-primary md:hidden"
              aria-label={menuToggleLabel}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Icon name={menuOpen ? "x" : "menu"} size={24} />
            </button>
          </div>
        </Container>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 transition-all duration-500 md:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div
          className="absolute inset-0 bg-background/90 backdrop-blur-xl"
          onClick={closeMenu}
        />
        <div
          className={cn(
            "absolute inset-x-4 top-20 rounded-2xl border border-foreground/10 bg-surface p-6 transition-all duration-500",
            menuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          )}
        >
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <ScrollLink
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-lg text-foreground/80 transition-all duration-300 hover:bg-foreground/5 hover:text-primary"
              >
                {link.label}
              </ScrollLink>
            ))}
            <ScrollLink
              href={cta.href}
              onClick={closeMenu}
              className="mt-4 rounded-lg bg-primary px-4 py-3 text-center font-medium text-primary-foreground transition-colors hover:bg-primary-dark"
            >
              {cta.label}
            </ScrollLink>
          </div>
        </div>
      </div>
    </>
  );
}
