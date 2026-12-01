import type { Metadata } from "next";
import { skillGroups } from "@/data/skills";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { TechIcon } from "@/components/ui/tech-icon";
import { Reveal } from "@/components/animations/Reveal";
import { ContactCta } from "@/components/contact/ContactCta";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills of Penukonda Madhav across languages, AI/ML, agentic AI, backend systems, cloud infrastructure, data analytics and robotics.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <>
      <Section className="pt-32 sm:pt-36">
        <SectionHeading
          as="h1"
          id="04"
          eyebrow="Skills"
          title="A technical toolkit, grouped by how it’s used."
          description="No percentage bars. Highlighted items are core strengths used repeatedly across projects or in professional work; the rest are tools I’ve used hands-on."
        />
        <div className="mb-10 flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-2.5 w-2.5 rounded-sm border border-accent/60 bg-accent-dim" /> Core strength
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-2.5 w-2.5 rounded-sm border border-line-strong" /> Hands-on experience
          </span>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.04} className="card flex flex-col p-6">
              <p className="font-mono text-xs text-accent">{String(gi + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-lg font-semibold text-fg">{g.title}</h2>
              <p className="mt-1 text-sm text-fg-subtle">{g.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => {
                  const core = s.depth === "core";
                  return (
                    <li
                      key={s.name}
                      className={cn(
                        "inline-flex min-h-9 items-center gap-2 rounded-lg border px-3 text-sm",
                        core ? "border-accent/40 bg-accent-dim text-fg" : "border-line text-fg-muted",
                      )}
                    >
                      {s.icon && <TechIcon name={s.icon} className={core ? "text-accent" : "text-fg-subtle"} />}
                      {s.name}
                      <span className="sr-only">{core ? "(core strength)" : "(hands-on experience)"}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>
      <ContactCta />
    </>
  );
}
