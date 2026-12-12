"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { Container, ArrowIcon } from "@/components/ui/primitives";
import { LanguageToggle, ThemeToggle } from "@/components/ui/Toggles";

const SECTIONS = ["projects", "experience", "education"] as const;

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const wideNavigation = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const navigation = wideNavigation.current;
    if (!open || !navigation) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setOpen(false);
    });
    observer.observe(navigation);
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  const navLabels: Record<(typeof SECTIONS)[number], string> = {
    projects: t.nav.projects,
    experience: t.nav.experience,
    education: t.nav.education,
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-contrast"
      >
        {t.a11y.skip}
      </a>
      <header
        ref={header}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            menuButton.current?.focus();
          }
        }}
        className={cn("site-header", (scrolled || open) && "scrolled")}
      >
        <Container className="nav-row">
          <a href="#top" className="monogram" aria-label={t.a11y.home}>
            <svg viewBox="0 0 66 36" width="64" height="36" fill="none" stroke="currentColor" strokeWidth="8" aria-hidden="true">
              <path d="M24 2v19a10 10 0 0 1-20 0" />
              <circle cx="48" cy="18" r="13" />
              <circle cx="48" cy="18" r="4.7" fill="var(--signal)" stroke="none" />
            </svg>
          </a>
          <nav ref={wideNavigation} aria-label={t.a11y.navigation} className="wide-navigation">
            {SECTIONS.map((key) => <a key={key} href={`#${key}`}>{navLabels[key]}</a>)}
          </nav>
          <div className="nav-tools">
            <LanguageToggle />
            <ThemeToggle />
            <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>
              {t.hero.contact}<ArrowIcon className="-rotate-45" />
            </a>
            <button type="button" ref={menuButton} className="compact-navigation"
              onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-navigation"
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}>
              <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d={open ? "M5 5l14 14m0-14L5 19" : "M2 8h20M2 16h20"} />
              </svg>
            </button>
          </div>
        </Container>
        <div id="mobile-navigation" hidden={!open} className="compact-navigation">
          <Container>
            <nav aria-label={t.a11y.navigation}>
              {SECTIONS.map(key => (
                <a key={key} href={`#${key}`} onClick={() => setOpen(false)}>{navLabels[key]}</a>
              ))}
            </nav>
          </Container>
        </div>
      </header>
    </>
  );
}
