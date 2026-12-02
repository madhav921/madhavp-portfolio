import type { Metadata } from "next";
import Link from "next/link";
import { awards, leadership } from "@/data/achievements";
import { profile } from "@/data/profile";
import { Section, SectionHeading, Tag, TextLink } from "@/components/ui/primitives";
import { Medal, medalLabel } from "@/components/achievements/Medal";
import { CompanyMark } from "@/components/experience/CompanyMark";
import { Reveal } from "@/components/animations/Reveal";
import { ContactCta } from "@/components/contact/ContactCta";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Inter IIT Tech Meet Gold, Silver and Bronze medals and Team Humanoid leadership at IIT Kanpur — achievements of Penukonda Madhav.",
  alternates: { canonical: "/achievements" },
};

const ring: Record<string, string> = {
  gold: "border-gold/40",
  silver: "border-silver/30",
  bronze: "border-bronze/40",
};

export default function AchievementsPage() {
  const byEvent = ["Inter IIT Tech Meet 11.0", "Inter IIT Tech Meet 10.0"].map((ev) => ({
    event: ev,
    items: awards.filter((a) => a.event === ev),
  }));

  return (
    <>
      <Section className="pt-32 sm:pt-36">
        <SectionHeading
          as="h1"
          id="05"
          eyebrow="Achievements"
          title="Medals, leadership and the teams behind them."
          description="Three Inter IIT Tech Meet medals across two editions, and two years leading Team Humanoid’s AI and electronics work at IIT Kanpur."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06} className={cn("hud-corners card card-hover medal-hover relative overflow-hidden p-6", ring[a.tier])}>
              <div aria-hidden className={cn("pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl", a.tier === "gold" ? "bg-gold/15" : a.tier === "silver" ? "bg-silver/10" : "bg-bronze/15")} />
              <Medal tier={a.tier} size={72} />
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">
                {medalLabel(a.tier)} Medal
              </p>
              <h2 className="mt-1 text-lg font-semibold leading-snug text-fg">{a.title}</h2>
              <p className="mt-1 text-sm text-fg-muted">{a.event}</p>
              {a.description && <p className="mt-3 text-sm text-fg-subtle">{a.description}</p>}
              {a.projectSlug && (
                <div className="mt-4">
                  <TextLink href={`/projects/${a.projectSlug}`}>View case study</TextLink>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line" labelledBy="timeline-title">
        <SectionHeading id="05.1" eyebrow="By edition" title={<span id="timeline-title">Inter IIT Tech Meet timeline</span>} />
        <ol className="relative space-y-6 border-l border-line pl-8">
          {byEvent.map((g) => (
            <li key={g.event} className="relative">
              <span aria-hidden className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
              <h3 className="font-semibold text-fg">{g.event}</h3>
              <ul className="mt-2 space-y-1.5">
                {g.items.map((a) => (
                  <li key={a.title} className="flex items-center gap-3 text-sm text-fg-muted">
                    <Medal tier={a.tier} size={22} />
                    <span>
                      <span className="text-fg">{medalLabel(a.tier)}</span> — {a.title}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-line" labelledBy="leadership-title">
        <SectionHeading id="05.2" eyebrow="Leadership" title={<span id="leadership-title">Leadership & mentoring</span>} />
        {leadership.map((l) => (
          <Reveal key={l.organization} className="card mb-5 grid gap-8 p-6 sm:p-8 lg:grid-cols-[auto_1fr]">
            <div className="flex items-start gap-4 lg:flex-col">
              <CompanyMark name="IIT Kanpur" shortName="IITK" size="lg" highlight />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{l.years}</p>
                <h3 className="mt-1 text-xl font-semibold text-fg">{l.role}</h3>
                <p className="text-fg-muted">{l.organization}</p>
              </div>
            </div>
            <div>
              <ul className="space-y-3">
                {l.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed text-fg-muted">
                    <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
              {l.projectSlug && (
                <div className="mt-5">
                  <TextLink href={`/projects/${l.projectSlug}`}>View related project</TextLink>
                </div>
              )}
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {l.focus.map((f) => (
                  <li key={f}>
                    <Tag>{f}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
        <p className="mt-6 text-sm text-fg-subtle">
          Education: {profile.education.degree}, {profile.education.institution} ({profile.education.years}). Also see{" "}
          <Link href="/research" className="text-accent underline underline-offset-2">
            research & publications
          </Link>
          .
        </p>
      </Section>
      <ContactCta />
    </>
  );
}
