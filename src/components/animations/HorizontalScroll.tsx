import type { ReactNode } from "react";
import { HScrollFX } from "./HScrollFX";

/**
 * Side-scrolling section.
 *  - Desktop + scroll-driven-animation support: the section pins and the track
 *    slides horizontally as you scroll down (pure CSS).
 *  - Everywhere else: a native horizontal swipe carousel with scroll snapping.
 * HScrollFX adds the focus fade (cards brighten as they reach the reading
 * position and dim as they leave to the left) and the step indicator.
 */
export function HorizontalScroll({
  header,
  children,
  titles,
  label,
}: {
  header: ReactNode;
  children: ReactNode;
  titles: string[];
  label: string;
}) {
  return (
    <section className="hscroll" style={{ ["--n" as string]: titles.length }} aria-label={label}>
      <div className="hscroll-sticky">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{header}</div>
        <div className="hscroll-viewport">
          <ul className="hscroll-track">{children}</ul>
        </div>
        <div className="mx-auto mt-4 w-full max-w-6xl px-5 sm:px-8">
          <HScrollFX titles={titles} />
        </div>
      </div>
    </section>
  );
}

export function HorizontalItem({ children }: { children: ReactNode }) {
  return <li className="hscroll-item">{children}</li>;
}
