import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { experience, formatRange } from "@/data/experience";
import { Section, SectionHeading, Tag } from "@/components/ui/primitives";
import { CompanyMark } from "@/components/experience/CompanyMark";
import { GithubIcon } from "@/components/ui/icons";
import { CareerTimeline } from "@/components/experience/CareerTimeline";
import { Reveal } from "@/components/animations/Reveal";
import { ContactCta } from "@/components/contact/ContactCta";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Penukonda Madhav: Software Engineer (SDE-2) at Jaguar Land Rover, and internships at Brilliant Mode and Dr. Reddy’s Laboratories.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <Section className="pt-32 sm:pt-36">
        <SectionHeading
          as="h1"
          id="02"
          eyebrow="Experience"
          title="Career, from campus to the car."
          description="Applied AI, platform software and vehicle networking at Jaguar Land Rover — built on internships in healthcare ML and generative AI."
        />
        <CareerTimeline />
      </Section>

      <Section className="border-t border-line" labelledBy="roles-title">
        <h2 id="roles-title" className="sr-only">
          Roles
        </h2>
        <ol className="relative space-y-8">
          <span aria-hidden className="absolute bottom-0 left-7 top-0 hidden w-px bg-line md:block" />
          {experience.map((e) => (
            <li key={e.slug} className="relative md:pl-20">
              <div className="absolute left-0 top-6 hidden md:block">
                <CompanyMark name={e.company} shortName={e.shortName} logo={e.companyLogo} highlight={e.primary} />
              </div>
              <Reveal
                as="article"
                className={cn("card relative overflow-hidden p-6 sm:p-8", e.primary && "hud-corners border-accent/30")}
              >
                {e.primary && (
                  <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
                )}
                <header className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="md:hidden">
                      <CompanyMark name={e.company} shortName={e.shortName} logo={e.companyLogo} highlight={e.primary} />
                    </div>
                    <div>
                      <p className={cn("font-mono text-[11px] uppercase tracking-[0.2em]", e.primary ? "text-accent" : "text-fg-subtle")}>
                        {e.primary ? "Current role" : e.type}
                      </p>
                      <h3 className={cn("mt-1 font-semibold text-fg", e.primary ? "text-2xl sm:text-3xl" : "text-xl")}>
                        {e.company}
                      </h3>
                      <p className="text-fg-muted">{e.designation}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 font-mono text-xs text-fg-subtle sm:items-end">
                    <span>{formatRange(e.startDate, e.endDate)}</span>
                    {e.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden /> {e.location}
                      </span>
                    )}
                    {e.companyWebsite && (
                      <a
                        href={e.companyWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-1 text-fg-muted hover:text-accent"
                      >
                        Company website <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </a>
                    )}
                  </div>
                </header>

                <p className="relative mt-5 max-w-3xl leading-relaxed text-fg-muted">{e.summary}</p>

                <div className={cn("relative mt-6 grid gap-4", e.achievementGroups.length === 2 && "lg:grid-cols-2", e.achievementGroups.length === 3 && "lg:grid-cols-3", e.achievementGroups.length >= 4 && "md:grid-cols-2")}>
                  {e.achievementGroups.map((g) => (
                    <section key={g.title} className="rounded-xl border border-line bg-white/[0.015] p-5">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{g.title}</h4>
                      <ul className="mt-3 space-y-2.5">
                        {g.items.map((it) => (
                          <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-fg-muted">
                            <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {it}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>

                {e.links && e.links.length > 0 && (
                  <ul className="relative mt-6 flex flex-wrap gap-2" aria-label="Related links">
                    {e.links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line-strong px-3 text-sm text-fg-muted transition-colors hover:border-accent/60 hover:text-fg"
                        >
                          {l.href.includes("github.com") ? <GithubIcon className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" aria-hidden />}
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="relative mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {e.technologies.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-xs text-fg-subtle">
          Descriptions cover outcomes only — no proprietary architecture or confidential details.
        </p>
      </Section>
      <ContactCta />
    </>
  );
}
