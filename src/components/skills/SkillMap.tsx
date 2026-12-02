import Link from "next/link";
import { skillMap } from "@/data/skillmap";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

const projectTitle = new Map(projects.map((p) => [p.slug, p.title]));
const roleName = new Map(experience.map((e) => [e.slug, e.shortName === "DRL" ? "Dr. Reddy’s" : e.company]));

/**
 * Evidence-based skill map: bar length = number of projects + roles where the
 * area was used. Counts are derived from data, never self-rated.
 */
export function SkillMap() {
  const max = Math.max(...skillMap.map((a) => a.projects.length + a.roles.length));
  return (
    <div className="grid gap-4">
      {skillMap.map((area, i) => {
        const total = area.projects.length + area.roles.length;
        const supporting = area.tier === "supporting";
        return (
          <Reveal
            key={area.id}
            as="article"
            className={cn(
              "card card-hover grid gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]",
              supporting && "border-dashed bg-transparent",
            )}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className={cn("text-lg font-semibold", supporting ? "text-fg-muted" : "text-fg")}>{area.title}</h3>
                {supporting && <Tag className="text-[10px] uppercase tracking-[0.16em]">Supporting</Tag>}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{area.summary}</p>
              <div className="mt-4" aria-hidden>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.04]">
                  <div
                    className={cn("skill-bar h-full rounded-full", supporting ? "bg-fg-subtle/60" : "bg-accent")}
                    style={{ width: `${Math.round((total / max) * 100)}%` }}
                  />
                </div>
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
                Evidence: {area.projects.length} project{area.projects.length === 1 ? "" : "s"} · {area.roles.length} role
                {area.roles.length === 1 ? "" : "s"}
              </p>
            </div>
            <div className="grid gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">Where it’s used</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {area.projects.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={`/projects/${slug}`}
                        className="inline-flex min-h-8 items-center rounded-md border border-line-strong px-2.5 text-xs text-fg transition-colors hover:border-accent/60 hover:text-accent"
                      >
                        {projectTitle.get(slug) ?? slug}
                      </Link>
                    </li>
                  ))}
                  {area.roles.map((slug) => (
                    <li key={slug}>
                      <Link
                        href="/experience"
                        className="inline-flex min-h-8 items-center rounded-md border border-dashed border-line-strong px-2.5 text-xs text-fg-muted transition-colors hover:border-accent/60 hover:text-accent"
                      >
                        {roleName.get(slug) ?? slug}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">Tools</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {area.tools.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
