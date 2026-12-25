"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";
import { NAV_LINKS } from "./landing-data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href),
    ).filter((el): el is Element => Boolean(el));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.1, 0.3, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-mc-line/80 bg-white/85 shadow-[0_8px_30px_-20px_rgba(11,27,51,0.22)] backdrop-blur-xl"
          : "border-b border-transparent bg-mc-canvas/70 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mc-blue"
          aria-label="MicroCredit — back to top"
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "page" : undefined}
              className={cn(
                "relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                active === link.href
                  ? "text-mc-navy"
                  : "text-mc-slate hover:text-mc-navy",
              )}
            >
              {link.label}
              {active === link.href && (
                <span className="absolute inset-x-3 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-mc-blue to-mc-teal" />
              )}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-xl border border-mc-line bg-white px-4 py-2.5 text-[13px] font-semibold text-mc-navy transition-all hover:border-mc-navy/25 hover:bg-mc-soft"
          >
            Contact Me
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-mc-navy px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(11,27,51,0.65)] transition-all hover:bg-mc-blue hover:shadow-[0_12px_28px_-10px_rgba(29,78,216,0.45)]"
          >
            Request a Demo
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-xl border border-mc-line bg-white text-mc-navy lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-mc-line bg-white/95 px-5 pb-5 pt-3 shadow-lg backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium",
                  active === link.href
                    ? "bg-mc-soft text-mc-blue"
                    : "text-mc-slate hover:bg-mc-canvas hover:text-mc-navy",
                )}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-xl border border-mc-line px-3 py-2.5 text-sm font-semibold text-mc-navy"
            >
              Contact Me
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-xl bg-mc-navy px-3 py-2.5 text-sm font-semibold text-white"
            >
              Request a Demo
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
