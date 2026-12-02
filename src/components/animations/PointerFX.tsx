"use client";

import { useEffect } from "react";

/**
 * One passive, rAF-throttled pointer listener drives every hover effect:
 *  - --cx/--cy on <html>: page-wide ambient glow + background grid lens
 *    (eased towards the pointer so it trails slightly)
 *  - --mx/--my on the hovered .card / [data-spot]: spotlight + border glow
 *  - --rx/--ry on [data-tilt]: subtle 3D tilt
 * Disabled on touch devices and when the user prefers reduced motion.
 */
export function PointerFX() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const root = document.documentElement;
    root.classList.add("fx-on");
    let frame = 0;
    let lastEvent: PointerEvent | null = null;
    let active: HTMLElement | null = null;
    // eased background position
    let tx = -1000, ty = -1000, cx = -1000, cy = -1000, easing = 0;
    const ease = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      if (Math.abs(tx - cx) < 0.3 && Math.abs(ty - cy) < 0.3) {
        cx = tx;
        cy = ty;
        easing = 0;
      } else {
        easing = requestAnimationFrame(ease);
      }
      root.style.setProperty("--cx", `${cx.toFixed(1)}px`);
      root.style.setProperty("--cy", `${cy.toFixed(1)}px`);
    };

    const clear = (el: HTMLElement) => {
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };

    const update = () => {
      frame = 0;
      const e = lastEvent;
      if (!e) return;
      if (cx < -999) {
        cx = e.clientX;
        cy = e.clientY;
      }
      tx = e.clientX;
      ty = e.clientY;
      if (!easing) easing = requestAnimationFrame(ease);

      const target = (e.target as Element | null)?.closest?.<HTMLElement>(".card, [data-spot], [data-tilt]") ?? null;
      if (active && active !== target) clear(active);
      active = target;
      if (!target) return;

      const r = target.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      target.style.setProperty("--mx", `${x}px`);
      target.style.setProperty("--my", `${y}px`);
      if (target.hasAttribute("data-tilt")) {
        const max = Number(target.dataset.tilt) || 4;
        target.style.setProperty("--ry", `${((x / r.width - 0.5) * 2 * max).toFixed(2)}deg`);
        target.style.setProperty("--rx", `${(-(y / r.height - 0.5) * 2 * max).toFixed(2)}deg`);
      }
    };

    const onMove = (e: PointerEvent) => {
      lastEvent = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      if (active) clear(active);
      active = null;
      cancelAnimationFrame(easing);
      easing = 0;
      tx = ty = cx = cy = -1000;
      root.style.setProperty("--cx", "-1000px");
      root.style.setProperty("--cy", "-1000px");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(easing);
      root.classList.remove("fx-on");
    };
  }, []);

  return (
    <>
      <div aria-hidden className="fx-ambient" />
      <div aria-hidden className="fx-grid" />
    </>
  );
}
