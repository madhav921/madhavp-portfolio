"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Focus fade + step indicator for HorizontalScroll.
 * One rAF-throttled scroll handler (only while the section is on screen)
 * writes --f on each card: 1 inside a reading band that drifts from left to
 * right as you progress, fading out towards the right edge (incoming) and the
 * left edge (leaving).
 */
export function HScrollFX({ titles }: { titles: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = titles.length;

  useEffect(() => {
    const section = ref.current?.closest<HTMLElement>(".hscroll");
    const viewport = section?.querySelector<HTMLElement>(".hscroll-viewport");
    if (!section || !viewport) return;
    const items = Array.from(section.querySelectorAll<HTMLElement>(".hscroll-item"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let visible = false;
    let last = -1;

    const progress = () => {
      if (getComputedStyle(viewport).overflowX === "visible") {
        const r = section.getBoundingClientRect();
        return clamp(-r.top / Math.max(1, r.height - window.innerHeight));
      }
      return clamp(viewport.scrollLeft / Math.max(1, viewport.scrollWidth - viewport.clientWidth));
    };

    const update = () => {
      frame = 0;
      const vw = window.innerWidth;
      const p = progress();
      const band = 0.35 + 0.3 * p; // reading position drifts with progress
      let best = 0;
      let bestD = Infinity;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = (r.left + r.width / 2) / vw - band;
        const ad = Math.abs(d);
        if (ad < bestD) {
          bestD = ad;
          best = i;
        }
        if (reduced) return;
        let f = 1;
        if (d > 0.2) f = 1 - (d - 0.2) / 0.45; // incoming from the right
        else if (d < -0.2) f = 1 - (-d - 0.2) / 0.35; // leaving to the left
        el.style.setProperty("--f", smooth(clamp(f)).toFixed(3));
      });
      if (best !== last) {
        last = best;
        setActive(best);
      }
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    io.observe(section);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    viewport.addEventListener("scroll", schedule, { passive: true });
    visible = true;
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      viewport.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (i: number) => {
    const section = ref.current?.closest<HTMLElement>(".hscroll");
    const viewport = section?.querySelector<HTMLElement>(".hscroll-viewport");
    const item = section?.querySelectorAll<HTMLElement>(".hscroll-item")[i];
    if (!section || !viewport || !item) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (getComputedStyle(viewport).overflowX === "visible") {
      const top = section.getBoundingClientRect().top + window.scrollY;
      const travel = section.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (n > 1 ? i / (n - 1) : 0) * travel, behavior });
    } else {
      viewport.scrollTo({ left: item.offsetLeft - (viewport.clientWidth - item.offsetWidth) / 2, behavior });
    }
  };

  return (
    <div ref={ref} className="flex items-center justify-between gap-6">
      <p className="flex min-w-0 items-baseline gap-4">
        <span className="shrink-0 font-mono text-xs tabular-nums text-fg-subtle">
          <span className="text-fg">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
        </span>
        <span key={active} className="hs-title truncate text-sm text-fg-muted">
          {titles[active]}
        </span>
      </p>
      <nav aria-label="Featured projects" className="flex shrink-0 items-center">
        {titles.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show project ${i + 1}: ${t}`}
            aria-current={i === active}
            className="hs-step-btn grid h-8 min-w-6 place-items-center px-1"
          >
            <span className="hs-step" />
          </button>
        ))}
      </nav>
    </div>
  );
}
