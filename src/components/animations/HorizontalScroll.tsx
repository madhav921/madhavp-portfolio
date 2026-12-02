import type { ReactNode } from "react";

/**
 * Side-scrolling section.
 *  - Desktop + scroll-driven-animation support: the section pins and the track
 *    slides horizontally as you scroll down (pure CSS, no JS).
 *  - Everywhere else: a native horizontal swipe carousel with scroll snapping.
 */
export function HorizontalScroll({
  header,
  children,
  count,
  label,
}: {
  header: ReactNode;
  children: ReactNode;
  count: number;
  label: string;
}) {
  return (
    <section className="hscroll" style={{ ["--n" as string]: count }} aria-label={label}>
      <div className="hscroll-sticky">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{header}</div>
        <div className="hscroll-viewport">
          <ul className="hscroll-track">{children}</ul>
        </div>
        <div className="mx-auto mt-3 w-full max-w-6xl px-5 sm:px-8">
          <div aria-hidden className="hscroll-progress-rail">
            <div className="hscroll-progress" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HorizontalItem({ children }: { children: ReactNode }) {
  return <li className="hscroll-item">{children}</li>;
}
