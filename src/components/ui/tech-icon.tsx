import * as si from "simple-icons";
import { cn } from "@/lib/utils";

type SimpleIcon = { title: string; path: string; hex: string };

/** Server-only: renders a simple-icons glyph by export name (e.g. "siPython"). */
export function TechIcon({ name, className }: { name: string; className?: string }) {
  const icon = (si as unknown as Record<string, SimpleIcon | undefined>)[name];
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("h-4 w-4 shrink-0 fill-current", className)}>
      <path d={icon.path} />
    </svg>
  );
}
