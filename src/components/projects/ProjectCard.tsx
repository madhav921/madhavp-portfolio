import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink, Package } from "lucide-react";
import type { Project } from "@/types";
import { GithubIcon } from "@/components/ui/icons";
import { Tag } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

/**
 * The whole card navigates to the case study (stretched link), while the
 * individual external links stay separately focusable above it.
 */
export function ProjectCard({
  project,
  priority,
  variant = "default",
  headingLevel = "h3",
}: {
  project: Project;
  priority?: boolean;
  variant?: "default" | "wide" | "compact";
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const extLinks = [
    project.githubUrl && { href: project.githubUrl, label: "GitHub", icon: <GithubIcon className="h-3.5 w-3.5" /> },
    project.packageUrl && { href: project.packageUrl, label: "PyPI", icon: <Package className="h-3.5 w-3.5" aria-hidden /> },
    project.liveDemoUrl && { href: project.liveDemoUrl, label: "Live demo", icon: <ExternalLink className="h-3.5 w-3.5" aria-hidden /> },
    project.paperUrl && { href: project.paperUrl, label: "Paper", icon: <BookOpen className="h-3.5 w-3.5" aria-hidden /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];

  return (
    <article
      data-tilt="3"
      className={cn(
        "card card-hover group relative flex h-full flex-col overflow-hidden",
        variant === "wide" && "md:grid md:grid-cols-[1.15fr_1fr]",
      )}
    >
      <div className="pc-cover relative aspect-[16/9] overflow-hidden border-b border-line bg-bg md:border-b-0">
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
          fill
          unoptimized
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-md border border-line-strong bg-bg/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted backdrop-blur-sm">
          {project.categories[0]}
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col p-5 sm:p-6", variant === "wide" && "md:border-l md:border-line")}>
        {project.context && (
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{project.context}</p>
        )}
        <H className="text-xl font-semibold tracking-tight text-fg">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </H>
        <p className="mt-1 text-sm text-fg-subtle">{project.subtitle}</p>
        <p className={cn("pc-summary mt-3 text-sm leading-relaxed text-fg-muted", variant === "compact" && "line-clamp-3")}>{project.summary}</p>

        {project.metrics.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 gap-3">
            {project.metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="rounded-lg border border-line bg-white/[0.015] px-3 py-2">
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-mono text-lg font-semibold text-fg">{m.value}</dd>
                <dd className="text-[11px] leading-tight text-fg-subtle">{m.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className={cn("mt-5 flex flex-wrap gap-1.5", variant === "compact" && "hidden")} aria-label="Technologies">
          {project.technologies.slice(0, 5).map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
          {project.technologies.length > 5 && (
            <li>
              <Tag>+{project.technologies.length - 5}</Tag>
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            View case study
            <ArrowUpRight
              aria-hidden
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
          {extLinks.length > 0 && (
            <ul className="relative z-10 ml-auto flex gap-1.5">
              {extLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-line px-2.5 text-xs text-fg-muted transition-colors hover:border-accent/60 hover:text-fg"
                    aria-label={`${project.title} — ${l.label} (opens in new tab)`}
                  >
                    {l.icon}
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
