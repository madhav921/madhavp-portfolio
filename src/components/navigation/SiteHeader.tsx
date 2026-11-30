"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Command, Download, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { openCommandPalette } from "./CommandPalette";

interface NavItem {
  href: string;
  label: string;
  id: string;
}

export function SiteHeader({
  brand,
  items,
  resumeHref,
}: {
  brand: string;
  items: readonly NavItem[];
  resumeHref?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const links = items.filter((i) => i.href !== "/" && i.href !== "/contact");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
        scrolled || open
          ? "border-b border-line bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-[#03201d]"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-sm font-semibold tracking-[0.18em] text-fg"
          aria-label={`${brand} — home`}
        >
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-md border border-accent/40 bg-accent-dim">
            <span className="h-2 w-2 rounded-[2px] bg-accent transition-transform duration-300 group-hover:rotate-45" />
          </span>
          {brand}
        </Link>

        <ul className="ml-6 hidden items-center gap-1 lg:flex">
          {links.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm transition-colors",
                    active ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-[1px] h-px bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="hidden min-h-9 items-center gap-2 rounded-lg border border-line px-2.5 font-mono text-[11px] text-fg-subtle transition-colors hover:border-line-strong hover:text-fg md:inline-flex"
            aria-label="Open command palette (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5" aria-hidden />K
          </button>
          {resumeHref && (
            <a
              href={resumeHref}
              download
              className="hidden min-h-9 items-center gap-2 rounded-lg border border-line-strong px-3 text-sm text-fg transition-colors hover:border-accent/60 sm:inline-flex"
            >
              <Download className="h-4 w-4" aria-hidden />
              Resume
            </a>
          )}
          <Link
            href="/contact"
            className="hidden min-h-9 items-center rounded-lg bg-accent px-3 text-sm font-medium text-[#03201d] transition-colors hover:bg-accent-strong sm:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-lg border border-line text-fg lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-line bg-bg lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-8">
              {items.map((item, i) => {
                const active = isActive(item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center gap-4 border-b border-line text-lg",
                        active ? "text-fg" : "text-fg-muted",
                      )}
                    >
                      <span className="font-mono text-xs text-accent">{item.id}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mx-auto flex max-w-6xl gap-3 px-5 pb-8 sm:px-8">
              {resumeHref && (
                <a
                  href={resumeHref}
                  download
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line-strong text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden /> Resume
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openCommandPalette();
                }}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line text-sm text-fg-muted"
              >
                <Command className="h-4 w-4" aria-hidden /> Quick navigation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
