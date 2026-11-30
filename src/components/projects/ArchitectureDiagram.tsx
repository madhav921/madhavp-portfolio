import { ArrowDown, ArrowRight } from "lucide-react";
import type { Architecture } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Data-driven architecture diagram: stages flow left→right on desktop and
 * top→bottom on mobile. Built from real components listed in projects.ts.
 */
export function ArchitectureDiagram({ architecture, compact }: { architecture: Architecture; compact?: boolean }) {
  const { stages, supporting, caption } = architecture;
  return (
    <figure className="hud-corners card relative overflow-hidden p-5 sm:p-7">
      <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" />
      <ol
        className={cn(
          "relative flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch",
          compact && "lg:gap-1",
        )}
        aria-label="System components in data-flow order"
      >
        {stages.map((stage, i) => (
          <li key={stage.label} className="flex min-w-0 flex-col items-stretch gap-2 lg:flex-1 lg:flex-row">
            <div className="min-w-0 flex-1">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle lg:min-h-[2.6em]">
                <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> · {stage.label}
              </p>
              <div className="flex flex-col gap-2">
                {stage.nodes.map((n) => (
                  <div
                    key={n.label}
                    className="rounded-lg border border-line-strong bg-bg/80 px-3 py-2.5 backdrop-blur-[1px]"
                  >
                    <p className="text-sm font-medium text-fg">{n.label}</p>
                    {n.detail && <p className="mt-0.5 font-mono text-[11px] leading-snug text-fg-subtle">{n.detail}</p>}
                  </div>
                ))}
              </div>
            </div>
            {i < stages.length - 1 && (
              <div aria-hidden className="flex justify-center text-accent lg:self-center lg:px-0.5">
                <ArrowDown className="h-4 w-4 lg:hidden" />
                <ArrowRight className="hidden h-4 w-4 lg:block" />
              </div>
            )}
          </li>
        ))}
      </ol>
      {supporting && supporting.length > 0 && (
        <div className="relative mt-5 flex flex-wrap gap-2 border-t border-dashed border-line-strong pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle self-center mr-1">
            Also
          </span>
          {supporting.map((s) => (
            <span key={s.label} className="rounded-lg border border-accent/30 bg-accent-dim px-3 py-1.5 text-xs text-fg">
              {s.label}
              {s.detail && <span className="text-fg-muted"> — {s.detail}</span>}
            </span>
          ))}
        </div>
      )}
      <figcaption className="relative mt-4 text-xs text-fg-subtle">{caption}</figcaption>
    </figure>
  );
}
