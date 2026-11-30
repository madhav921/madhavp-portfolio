import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll reveals are pure CSS (scroll-driven animations, see globals.css).
 *  - Zero JavaScript, so they never block content or hydration.
 *  - Browsers without `animation-timeline` support simply show the content.
 *  - Disabled under prefers-reduced-motion.
 */
type Tag = "div" | "li" | "article" | "ul" | "section";

export function Reveal({
  children,
  className,
  delay = 0,
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  // `delay` staggers items slightly by shifting when the reveal completes.
  const style = delay ? ({ animationRangeEnd: `entry ${Math.min(90, 60 + Math.round(delay * 100))}%` } as CSSProperties) : undefined;
  return (
    <Comp className={cn("reveal", className)} style={style}>
      {children}
    </Comp>
  );
}

export function Stagger({
  children,
  className,
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
}) {
  return <Comp className={cn("reveal-group", className)}>{children}</Comp>;
}

export function StaggerItem({
  children,
  className,
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  return <Comp className={cn("reveal", className)}>{children}</Comp>;
}
