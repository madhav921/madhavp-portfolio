"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Download,
  FolderGit2,
  Home,
  Mail,
  Search,
  User,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const OPEN_EVENT = "madhavp:open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

interface Item {
  label: string;
  group: "Navigate" | "Projects" | "Links";
  icon: React.ReactNode;
  href: string;
  external?: boolean;
  download?: boolean;
  keywords?: string;
}

export function CommandPalette({
  resumeHref,
  github,
  linkedin,
  email,
  projects,
}: {
  resumeHref?: string;
  github?: string;
  linkedin?: string;
  email?: string;
  projects: { slug: string; title: string }[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const listId = useId();

  const items = useMemo<Item[]>(() => {
    const ic = "h-4 w-4";
    const list: Item[] = [
      { label: "Home", group: "Navigate", href: "/", icon: <Home className={ic} /> },
      { label: "About", group: "Navigate", href: "/about", icon: <User className={ic} /> },
      { label: "Experience", group: "Navigate", href: "/experience", icon: <Briefcase className={ic} />, keywords: "jlr jaguar work career" },
      { label: "Projects", group: "Navigate", href: "/projects", icon: <FolderGit2 className={ic} /> },
      { label: "Skills", group: "Navigate", href: "/skills", icon: <Code2 className={ic} />, keywords: "tech stack" },
      { label: "Achievements", group: "Navigate", href: "/achievements", icon: <Award className={ic} />, keywords: "inter iit medals humanoid" },
      { label: "Research", group: "Navigate", href: "/research", icon: <BookOpen className={ic} />, keywords: "publication paper" },
      { label: "Contact", group: "Navigate", href: "/contact", icon: <Mail className={ic} /> },
      ...projects.map<Item>((p) => ({
        label: p.title,
        group: "Projects",
        href: `/projects/${p.slug}`,
        icon: <ArrowRight className={ic} />,
        keywords: "case study project",
      })),
    ];
    if (resumeHref) list.push({ label: "Download Resume", group: "Links", href: resumeHref, download: true, icon: <Download className={ic} />, keywords: "cv pdf" });
    if (linkedin) list.push({ label: "LinkedIn", group: "Links", href: linkedin, external: true, icon: <LinkedinIcon className={ic} /> });
    if (github) list.push({ label: "GitHub", group: "Links", href: github, external: true, icon: <GithubIcon className={ic} /> });
    if (email) list.push({ label: "Email", group: "Links", href: email, external: false, icon: <Mail className={ic} />, keywords: "mail" });
    return list;
  }, [projects, resumeHref, github, linkedin, email]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.group} ${i.keywords ?? ""}`.toLowerCase().includes(q));
  }, [items, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
    restoreFocus.current?.focus?.();
  }, []);

  const show = useCallback(() => {
    restoreFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, show);
    };
  }, [open, close, show]);

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  const run = (item: Item) => {
    close();
    if (item.download) {
      const a = document.createElement("a");
      a.href = item.href;
      a.download = "";
      a.click();
    } else if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else if (item.href.startsWith("mailto:")) {
      window.location.assign(item.href);
    } else {
      router.push(item.href);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      run(filtered[active]);
    } else if (e.key === "Tab") {
      // Keep focus inside the dialog.
      e.preventDefault();
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <button
            type="button"
            aria-label="Close command palette"
            className="absolute inset-0 cursor-default bg-black/70"
            onClick={close}
            tabIndex={-1}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hud-corners relative w-full max-w-lg overflow-hidden rounded-xl border border-line-strong bg-bg-elev shadow-2xl"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 text-fg-subtle" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Jump to a page, project or link…"
                className="h-14 w-full bg-transparent text-sm text-fg placeholder:text-fg-subtle focus:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={filtered[active] ? `${listId}-${active}` : undefined}
                aria-autocomplete="list"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle">ESC</kbd>
            </div>
            <ul id={listId} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-fg-subtle">No results for “{query}”.</li>
              )}
              {filtered.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                return (
                  <li key={`${item.group}-${item.href}`} role="presentation">
                    {header && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
                        {header}
                      </p>
                    )}
                    <div
                      id={`${listId}-${i}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => run(item)}
                      className={cn(
                        "flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm",
                        i === active ? "bg-accent-dim text-fg" : "text-fg-muted",
                      )}
                    >
                      <span className={i === active ? "text-accent" : "text-fg-subtle"}>{item.icon}</span>
                      {item.label}
                      {i === active && <ArrowRight className="ml-auto h-4 w-4 text-accent" aria-hidden />}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[10px] text-fg-subtle">
              <span>↑↓ navigate · ↵ open</span>
              <span>⌘/Ctrl + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
