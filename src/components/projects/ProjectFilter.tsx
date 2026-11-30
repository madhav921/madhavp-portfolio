"use client";

import { Children, isValidElement, useState, type ReactElement, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Client-side category filter. Cards are rendered on the server and passed in
 * as children, each wrapped in <FilterItem categories={...}>.
 */
export function FilterItem({ children }: { categories: string[]; children: ReactNode }) {
  return <>{children}</>;
}

export function ProjectFilter({
  categories,
  children,
}: {
  categories: string[];
  children: ReactNode;
}) {
  const [active, setActive] = useState("All");
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<{
    categories: string[];
    children: ReactNode;
  }>[];
  const counts = Object.fromEntries(
    ["All", ...categories].map((c) => [
      c,
      c === "All" ? items.length : items.filter((i) => i.props.categories.includes(c)).length,
    ]),
  );
  const visible = items.filter((i) => active === "All" || i.props.categories.includes(active));

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="-mx-5 mb-8 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
          {["All", ...categories].map((c) => (
            <li key={c}>
              <button
                type="button"
                aria-pressed={active === c}
                disabled={counts[c] === 0}
                onClick={() => setActive(c)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  active === c
                    ? "border-accent/60 bg-accent-dim text-fg"
                    : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {c}
                <span className="font-mono text-[10px] text-fg-subtle">{counts[c]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} project{visible.length === 1 ? "" : "s"}
        {active !== "All" ? ` in ${active}` : ""}.
      </p>
      <motion.ul layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.li
              layout
              key={item.key}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              {item.props.children}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
