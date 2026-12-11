"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, LayoutGroup, motion, type Variants } from "motion/react";
import { ArrowUpRight, Bot, BrainCircuit, ChartSpline, Cloud, Cpu, Plus, ScanEye, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SkillBlockData {
  id: string;
  icon: "vision" | "cloud" | "agent" | "chart" | "chip" | "robot";
  title: string;
  summary: string;
  tier: "primary" | "supporting";
  tools: string[];
  projects: { slug: string; title: string; subtitle: string }[];
  roles: { slug: string; company: string; designation: string; range: string }[];
}

const ICONS = { vision: ScanEye, cloud: Cloud, agent: BrainCircuit, chart: ChartSpline, chip: Cpu, robot: Bot } as const;
const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- viewport helper: 2-column layout from lg (1024px) up ---------- */
const LG = "(min-width: 1024px)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(LG);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const useIsLg = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(LG).matches,
    () => true,
  );

/**
 * "What I work on" — big blocks that open into a detail panel.
 *
 * The panel is inserted after the row that holds the selected block, so the
 * grid never leaves holes; rows below glide down with layout animations and a
 * caret slides to point at whichever block is open.
 */
export function SkillBlocks({ areas }: { areas: SkillBlockData[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const isLg = useIsLg();
  const uid = useId();
  const buttons = useRef(new Map<string, HTMLButtonElement>());

  const close = useCallback(() => {
    setOpenId((cur) => {
      if (cur) buttons.current.get(cur)?.focus();
      return null;
    });
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, close]);

  // Rows: primary blocks pair up on large screens; supporting blocks take a full row.
  const rows: SkillBlockData[][] = [];
  for (const a of areas) {
    const last = rows[rows.length - 1];
    const pairable = isLg && a.tier === "primary" && last && last.length === 1 && last[0].tier === "primary";
    if (pairable) last.push(a);
    else rows.push([a]);
  }

  return (
    <LayoutGroup id={uid}>
      <div className="grid gap-4">
        {rows.map((row, r) => {
          const openInRow = row.find((a) => a.id === openId);
          const col = openInRow ? row.indexOf(openInRow) : 0;
          return (
            <Fragment key={row.map((a) => a.id).join("+")}>
              <div className={cn("grid gap-4", row.length === 2 && "lg:grid-cols-2")}>
                {row.map((a) => (
                  <Tile
                    key={a.id}
                    area={a}
                    open={a.id === openId}
                    wide={isLg && row.length === 1}
                    dimmed={openId !== null && a.id !== openId}
                    panelId={`${uid}-${a.id}-panel`}
                    titleId={`${uid}-${a.id}-title`}
                    buttonRef={(el) => {
                      if (el) buttons.current.set(a.id, el);
                      else buttons.current.delete(a.id);
                    }}
                    onToggle={() => setOpenId((cur) => (cur === a.id ? null : a.id))}
                  />
                ))}
              </div>
              <AnimatePresence initial={false}>
                {openInRow && (
                  <Panel
                    key={`panel-${r}`}
                    area={openInRow}
                    caretPos={row.length === 2 ? (col === 0 ? "25%" : "75%") : "3.5rem"}
                    id={`${uid}-${openInRow.id}-panel`}
                    labelledBy={`${uid}-${openInRow.id}-title`}
                    onClose={close}
                  />
                )}
              </AnimatePresence>
            </Fragment>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

/* ---------------------------------- tile ---------------------------------- */

function Tile({
  area,
  open,
  wide,
  dimmed,
  panelId,
  titleId,
  buttonRef,
  onToggle,
}: {
  area: SkillBlockData;
  open: boolean;
  wide: boolean;
  dimmed: boolean;
  panelId: string;
  titleId: string;
  buttonRef: (el: HTMLButtonElement | null) => void;
  onToggle: () => void;
}) {
  const Icon = ICONS[area.icon];
  const supporting = area.tier === "supporting";
  const evidence = area.projects.length + area.roles.length;
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-expanded={open}
      aria-controls={open ? panelId : undefined}
      onClick={onToggle}
      data-spot
      className={cn(
        "skill-tile card group relative flex w-full flex-col overflow-hidden p-6 text-left sm:p-7",
        supporting ? "min-h-0 border-dashed bg-none" : wide ? "min-h-[13rem]" : "min-h-[15rem] sm:min-h-[16.5rem]",
        open && "is-open",
        dimmed && "is-dimmed",
      )}
    >
      {/* large watermark glyph */}
      <Icon
        aria-hidden
        strokeWidth={0.75}
        className={cn(
          "skill-glyph pointer-events-none absolute -bottom-8 -right-6 text-accent",
          supporting ? "h-32 w-32" : "h-48 w-48",
        )}
      />

      <div className="relative flex items-start justify-between gap-4">
        <span
          aria-hidden
          className="skill-icon grid h-11 w-11 place-items-center rounded-xl border border-line-strong bg-white/[0.02] text-accent"
        >
          <Icon className="h-5 w-5" />
        </span>
        <span
          aria-hidden
          className="skill-toggle grid h-9 w-9 place-items-center rounded-full border border-line-strong text-fg-muted"
        >
          <Plus className="h-4 w-4" />
        </span>
      </div>

      <div className={cn("relative", supporting ? "mt-5" : "mt-auto pt-8")}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3
            id={titleId}
            className={cn(
              "font-semibold tracking-tight",
              supporting ? "text-xl text-fg-muted" : "text-2xl text-fg sm:text-[1.7rem]",
            )}
          >
            {area.title}
          </h3>
          {supporting && (
            <span className="rounded-full border border-line-strong px-2 py-0.5 text-[11px] text-fg-subtle">Supporting</span>
          )}
        </div>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">{area.summary}</p>

        <div className="mt-5 flex items-center gap-3">
          <span aria-hidden className="flex items-center gap-1">
            {area.projects.map((p) => (
              <span key={p.slug} className="skill-dot h-1.5 w-4 rounded-full bg-accent/80" />
            ))}
            {area.roles.map((r) => (
              <span key={r.slug} className="skill-dot h-1.5 w-4 rounded-full border border-accent/60" />
            ))}
          </span>
          <span className="text-xs text-fg-subtle">
            {area.projects.length} project{area.projects.length === 1 ? "" : "s"}
            {area.roles.length > 0 && `, ${area.roles.length} role${area.roles.length === 1 ? "" : "s"}`}
            <span className="sr-only"> — {evidence} pieces of evidence. {open ? "Hide details" : "Show details"}</span>
          </span>
        </div>
      </div>
    </button>
  );
}

/* ---------------------------------- panel --------------------------------- */

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.12 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: EASE } },
};

function Panel({
  area,
  caretPos,
  id,
  labelledBy,
  onClose,
}: {
  area: SkillBlockData;
  caretPos: string;
  id: string;
  labelledBy: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ height: { duration: 0.55, ease: EASE }, opacity: { duration: 0.3 } }}
      onAnimationComplete={(def) => {
        // Bring the whole panel into view once it has finished opening.
        if (typeof def === "object" && def && "height" in def && def.height === "auto") {
          ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      }}
      className="relative -mt-3 overflow-hidden pt-3"
    >
      {/* caret pointing at the open block */}
      <motion.span
        layout
        aria-hidden
        transition={{ duration: 0.5, ease: EASE }}
        className="skill-caret absolute top-[5px] z-10 h-3.5 w-3.5 -translate-x-1/2 rotate-45"
        style={{ left: caretPos }}
      />
      <div
        ref={ref}
        id={id}
        role="region"
        aria-labelledby={labelledBy}
        className="skill-panel relative overflow-hidden rounded-[var(--radius)] border border-accent/30 p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-line-strong text-fg-muted transition-colors hover:border-accent/60 hover:text-accent"
          aria-label="Close details"
        >
          <X className="h-4 w-4" />
        </button>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={area.id}
            variants={list}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
          >
            <div>
              <motion.h4 variants={item} className="pr-12 text-sm font-medium text-fg">
                Where I’ve used it
              </motion.h4>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {area.projects.map((p) => (
                  <motion.li key={p.slug} variants={item}>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="group/p flex h-full items-start justify-between gap-3 rounded-xl border border-line bg-white/[0.015] p-4 transition-colors hover:border-accent/50 hover:bg-accent/[0.04]"
                    >
                      <span className="min-w-0">
                        <span className="block font-medium text-fg">{p.title}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-fg-subtle">{p.subtitle}</span>
                      </span>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-300 group-hover/p:-translate-y-0.5 group-hover/p:translate-x-0.5 group-hover/p:text-accent" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="grid content-start gap-8">
              {area.roles.length > 0 && <div>
                <motion.h4 variants={item} className="text-sm font-medium text-fg">
                  In roles at
                </motion.h4>
                <ul className="mt-4 grid gap-2">
                  {area.roles.map((r) => (
                    <motion.li key={r.slug} variants={item}>
                      <Link
                        href="/experience"
                        className="block rounded-xl border border-dashed border-line-strong p-4 transition-colors hover:border-accent/50"
                      >
                        <span className="block font-medium text-fg">{r.company}</span>
                        <span className="mt-0.5 block text-xs text-fg-muted">{r.designation}</span>
                        <span className="mt-1 block font-mono text-[11px] text-fg-subtle">{r.range}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>}
              <div>
                <motion.h4 variants={item} className="text-sm font-medium text-fg">
                  Tools
                </motion.h4>
                <motion.ul variants={list} className="mt-3 flex flex-wrap gap-1.5">
                  {area.tools.map((t) => (
                    <motion.li key={t} variants={item}>
                      <span className="tag-hover inline-flex items-center rounded-md border border-line bg-white/[0.02] px-2 py-1 font-mono text-[11px] leading-none text-fg-muted">
                        {t}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
