import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, FileText, Package, PlayCircle, Terminal } from "lucide-react";
import { getProject, sortedProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import { isPlaceholder } from "@/lib/utils";
import type { Content } from "@/types";
import { ButtonLink, Container, DevPlaceholder, Eyebrow, Tag } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/ui/icons";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { Reveal } from "@/components/animations/Reveal";
import { JsonLd } from "@/components/layout/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return sortedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · ${profile.brand}`,
      description: project.summary,
      type: "article",
      url: `/projects/${project.slug}`,
      images: [{ url: `/images/projects/${project.slug}/og.png`, width: 1200, height: 675, alt: project.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · ${profile.brand}`,
      description: project.summary,
      images: [`/images/projects/${project.slug}/og.png`],
    },
  };
}

function Block({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="div">
      <section aria-labelledby={id} className="scroll-mt-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{label}</p>
        <h2 id={id} className="mt-2 text-2xl font-semibold tracking-tight text-fg">
          {title}
        </h2>
        <div className="mt-4 text-fg-muted">{children}</div>
      </section>
    </Reveal>
  );
}

function hasContent<T>(v: Content<T>): v is T {
  return !isPlaceholder(v);
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = sortedProjects.findIndex((p) => p.slug === slug);
  const next = sortedProjects[(idx + 1) % sortedProjects.length];

  const resources = [
    project.githubUrl && { href: project.githubUrl, label: project.githubLabel ?? "GitHub repository", icon: <GithubIcon className="h-4 w-4" /> },
    project.packageUrl && { href: project.packageUrl, label: "PyPI package", icon: <Package className="h-4 w-4" aria-hidden /> },
    project.liveDemoUrl && { href: project.liveDemoUrl, label: "Live demo", icon: <ExternalLink className="h-4 w-4" aria-hidden /> },
    project.documentationUrl && { href: project.documentationUrl, label: "Documentation", icon: <FileText className="h-4 w-4" aria-hidden /> },
    project.paperUrl && { href: project.paperUrl, label: "Publication", icon: <BookOpen className="h-4 w-4" aria-hidden /> },
    project.writeupUrl && { href: project.writeupUrl, label: "Technical write-up", icon: <FileText className="h-4 w-4" aria-hidden /> },
    project.videoUrl && { href: project.videoUrl, label: "Video", icon: <PlayCircle className="h-4 w-4" aria-hidden /> },
    ...(project.resources ?? []).map((r) => ({ href: r.href, label: r.label, icon: <FileText className="h-4 w-4" aria-hidden /> })),
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];

  const { problem, whyItMatters, solution, implementation, decisions, challenges } = project;

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": project.githubUrl ? "SoftwareSourceCode" : "CreativeWork",
          name: project.title,
          description: project.summary,
          url: `${siteUrl}/projects/${project.slug}`,
          author: { "@type": "Person", name: profile.name, url: siteUrl },
          keywords: project.technologies.join(", "),
          ...(project.githubUrl ? { codeRepository: project.githubUrl, programmingLanguage: "Python" } : {}),
        }}
      />

      {/* 1–3: hero */}
      <header className="relative overflow-hidden pt-28 sm:pt-32">
        <div aria-hidden className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link href="/projects" className="inline-flex min-h-10 items-center gap-2 text-sm text-fg-muted hover:text-fg">
              <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
            </Link>
          </nav>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Eyebrow id={String(project.order).padStart(2, "0")}>{project.categories.join(" · ")}</Eyebrow>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg text-balance sm:text-5xl">{project.title}</h1>
              <p className="mt-2 text-lg text-fg-subtle">{project.subtitle}</p>
              {project.context && <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">{project.context}</p>}
              <p className="mt-5 leading-relaxed text-fg-muted">{project.overview}</p>
              {resources.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {resources.slice(0, 3).map((r, i) => (
                    <ButtonLink key={r.label} href={r.href} external variant={i === 0 ? "primary" : "secondary"}>
                      {r.icon} {r.label}
                    </ButtonLink>
                  ))}
                </div>
              )}
            </div>
            <div className="hud-corners relative aspect-[16/9] overflow-hidden rounded-[var(--radius)] border border-line">
              <Image src={project.coverImage} alt={project.coverAlt} fill unoptimized priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
          </div>

          {project.metrics.length > 0 && (
            <dl
              className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line md:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
              style={{ "--cols": project.metrics.length } as React.CSSProperties}
            >
              {project.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse gap-1 bg-bg-elev px-5 py-5">
                  <dt className="text-xs text-fg-subtle">{m.label}</dt>
                  <dd className="font-mono text-2xl font-semibold text-fg">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Container>
      </header>

      <Container className="grid gap-16 py-20 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0 space-y-16">
          {/* 4–6 */}
          <div className="grid gap-10 md:grid-cols-2">
            <Block id="problem" label="01 · Problem" title="Problem statement">
              {hasContent(problem) ? <p className="leading-relaxed">{problem}</p> : <DevPlaceholder>{problem.placeholder}</DevPlaceholder>}
            </Block>
            <Block id="why" label="02 · Context" title="Why it matters">
              {hasContent(whyItMatters) ? <p className="leading-relaxed">{whyItMatters}</p> : <DevPlaceholder>{whyItMatters.placeholder}</DevPlaceholder>}
            </Block>
          </div>
          <Block id="solution" label="03 · Approach" title="Proposed solution">
            {hasContent(solution) ? <p className="max-w-3xl leading-relaxed">{solution}</p> : <DevPlaceholder>{solution.placeholder}</DevPlaceholder>}
          </Block>

          {/* 7 */}
          <Block id="architecture" label="04 · System" title="Architecture">
            <ArchitectureDiagram architecture={project.architecture} />
          </Block>

          {/* 8 */}
          <Block id="stack" label="05 · Stack" title="Technology stack">
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t}>
                  <Tag className="px-3 py-1.5 text-xs text-fg">{t}</Tag>
                </li>
              ))}
            </ul>
          </Block>

          {/* 9 */}
          {(hasContent(implementation) || process.env.NODE_ENV !== "production") && (
            <Block id="implementation" label="06 · Build" title="Core implementation">
              {hasContent(implementation) ? (
                <ul className="space-y-3">
                  {implementation.map((it) => (
                    <li key={it} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <DevPlaceholder>{implementation.placeholder}</DevPlaceholder>
              )}
            </Block>
          )}

          {project.install && (
            <Block id="install" label="Quick start" title="Installation">
              <pre className="card overflow-x-auto p-5 font-mono text-sm leading-7 text-fg">
                <code>
                  {project.install.map((l) => (
                    <span key={l} className="block">
                      <span className="select-none text-accent">$ </span>
                      {l}
                    </span>
                  ))}
                </code>
              </pre>
              {project.installNote && (
                <p className="mt-3 flex items-center gap-2 text-xs text-fg-subtle">
                  <Terminal className="h-3.5 w-3.5" aria-hidden /> {project.installNote}
                </p>
              )}
            </Block>
          )}

          {/* 10 */}
          {(hasContent(decisions) || process.env.NODE_ENV !== "production") && (
            <Block id="decisions" label="07 · Trade-offs" title="Engineering decisions">
              {hasContent(decisions) ? (
                <ul className="grid gap-4 md:grid-cols-2">
                  {decisions.map((d) => (
                    <li key={d.title} className="card p-5">
                      <h3 className="font-semibold text-fg">{d.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed">{d.body}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <DevPlaceholder>{decisions.placeholder}</DevPlaceholder>
              )}
            </Block>
          )}

          {/* 11 */}
          {(hasContent(challenges) || process.env.NODE_ENV !== "production") && (
            <Block id="challenges" label="08 · Hard parts" title="Engineering challenges">
              {hasContent(challenges) ? (
                <ul className="space-y-3">
                  {challenges.map((c) => (
                    <li key={c} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <DevPlaceholder>{challenges.placeholder}</DevPlaceholder>
              )}
            </Block>
          )}

          {/* 12 */}
          <Block id="results" label="09 · Outcome" title="Results & impact">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.results.map((r) => (
                <li key={r} className="hud-corners card p-5 text-sm leading-relaxed text-fg">
                  {r}
                </li>
              ))}
            </ul>
          </Block>

          {/* 13 */}
          <Block id="gallery" label="10 · Visuals" title="Gallery">
            {project.gallery.length > 0 ? (
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((g) => (
                  <li key={g.src}>
                    <figure className="card overflow-hidden">
                      <div className="relative aspect-[16/9]">
                        <Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" loading="lazy" />
                      </div>
                      <figcaption className="px-4 py-3 text-xs text-fg-subtle">
                        {g.caption} {g.illustrative && <span className="font-mono">· illustration</span>}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ) : (
              <>
                <figure className="card overflow-hidden">
                  <div className="relative aspect-[16/9]">
                    <Image src={project.coverImage} alt={project.coverAlt} fill unoptimized loading="lazy" sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-fg-subtle">Original technical illustration of the system — not a product screenshot.</figcaption>
                </figure>
                <div className="mt-4">
                  <DevPlaceholder>Add real screenshots to /public/images/projects/{project.slug}/ and list them in `gallery`.</DevPlaceholder>
                </div>
              </>
            )}
          </Block>
        </div>

        {/* 14–17: resources sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Resources</p>
            {resources.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {resources.map((r) => (
                  <li key={r.label}>
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center gap-3 rounded-lg border border-line px-3 text-sm text-fg-muted transition-colors hover:border-accent/60 hover:text-fg"
                    >
                      <span className="text-accent">{r.icon}</span>
                      {r.label}
                      <ExternalLink className="ml-auto h-3.5 w-3.5 text-fg-subtle" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                No public links for this project yet — happy to walk through it in a conversation.
              </p>
            )}
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">On this page</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {[
                ["problem", "Problem"],
                ["solution", "Solution"],
                ["architecture", "Architecture"],
                ["stack", "Stack"],
                ["results", "Results"],
              ].map(([id, l]) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-fg-muted hover:text-accent">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>

      <Container className="pb-12">
        <Link
          href={`/projects/${next.slug}`}
          className="card card-hover group flex items-center justify-between gap-4 p-6"
        >
          <span>
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Next project</span>
            <span className="mt-1 block text-xl font-semibold text-fg">{next.title}</span>
          </span>
          <ArrowRight className="h-5 w-5 text-accent transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </Container>
    </article>
  );
}
