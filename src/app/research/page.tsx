import type { Metadata } from "next";
import { BookOpen, FileText, Quote } from "lucide-react";
import { publications } from "@/data/publications";
import { ButtonLink, Section, SectionHeading, Tag, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { JsonLd } from "@/components/layout/JsonLd";
import { ContactCta } from "@/components/contact/ContactCta";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research and publications by Penukonda Madhav, including “Clustering dynamics of SiO₂–Pt active Janus colloids” in Physics of Fluids (AIP Publishing).",
  alternates: { canonical: "/research" },
};

function PaperPreview() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[1/1.3] w-full max-w-[240px] rotate-[-2deg] rounded-md border border-line-strong bg-[#f2f4f5] p-5 shadow-[0_30px_60px_-30px_rgba(67,217,200,0.4)]">
      <div className="h-2 w-16 rounded bg-[#1d6f68]" />
      <div className="mt-3 h-3 w-full rounded bg-[#2a3238]" />
      <div className="mt-1.5 h-3 w-3/4 rounded bg-[#2a3238]" />
      <div className="mt-3 h-1.5 w-5/6 rounded bg-[#9aa5ad]" />
      <div className="mt-4 space-y-1.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-1 rounded bg-[#c5ccd1]" style={{ width: `${92 - (i % 3) * 9}%` }} />
        ))}
      </div>
      <svg viewBox="0 0 100 50" className="mt-4 w-full">
        <path d="M5 45 Q30 40 50 25 T95 5" fill="none" stroke="#1d6f68" strokeWidth="2" />
        {[15, 32, 50, 68, 85].map((x, i) => (
          <circle key={x} cx={x} cy={44 - i * 9} r="2.5" fill="#2a3238" />
        ))}
        <line x1="5" y1="47" x2="95" y2="47" stroke="#9aa5ad" />
      </svg>
      <div className="mt-3 space-y-1.5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-1 rounded bg-[#c5ccd1]" style={{ width: `${88 - (i % 2) * 14}%` }} />
        ))}
      </div>
      <p className="absolute bottom-3 right-4 font-mono text-[8px] text-[#6b7780]">Phys. Fluids</p>
    </div>
  );
}

export default function ResearchPage() {
  return (
    <>
      <Section className="pt-32 sm:pt-36">
        <SectionHeading
          as="h1"
          id="06"
          eyebrow="Research"
          title="Computer vision in service of physics."
          description="At IIT Kanpur I built the image-analysis pipeline for an experimental study of self-propelled colloids — work published in Physics of Fluids."
        />
        {publications.map((p) => (
          <Reveal as="article" key={p.doi ?? p.title} className="hud-corners card grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_260px]">
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@type": "ScholarlyArticle",
                headline: p.title.replace("₂", "2"),
                author: p.authors.map((a) => ({ "@type": "Person", name: a })),
                isPartOf: { "@type": "Periodical", name: p.journal, publisher: { "@type": "Organization", name: p.publisher } },
                ...(p.doi ? { identifier: `https://doi.org/${p.doi}`, sameAs: [p.paperUrl, p.preprintUrl].filter(Boolean) } : {}),
              }}
            />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent-dim px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden /> {p.journal}
                </span>
                <span className="font-mono text-xs text-fg-subtle">{p.publisher}</span>
                {p.date && <span className="font-mono text-xs text-fg-subtle">· {p.date}</span>}
              </div>
              <h2 className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-fg text-balance sm:text-3xl">{p.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                {p.authors.map((a, i) => (
                  <span key={a}>
                    {a === p.highlightAuthor ? <strong className="font-semibold text-accent">{a}</strong> : a}
                    {i < p.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              {p.doi && (
                <p className="mt-2 font-mono text-xs text-fg-subtle">
                  DOI:{" "}
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className="text-fg-muted hover:text-accent">
                    {p.doi}
                  </a>
                </p>
              )}

              <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Summary</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{p.abstract}</p>

              <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">My contribution</h3>
              <ul className="mt-3 space-y-2.5">
                {p.contribution.map((c) => (
                  <li key={c} className="flex gap-3 leading-relaxed text-fg">
                    <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-1.5">
                {p.keywords.map((k) => (
                  <li key={k}>
                    <Tag>{k}</Tag>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                {p.paperUrl && (
                  <ButtonLink href={p.paperUrl} external variant="primary">
                    <BookOpen className="h-4 w-4" aria-hidden /> Read on publisher site
                  </ButtonLink>
                )}
                {p.preprintUrl && (
                  <ButtonLink href={p.preprintUrl} external>
                    <Quote className="h-4 w-4" aria-hidden /> arXiv preprint
                  </ButtonLink>
                )}
                {p.pdfUrl && (
                  <ButtonLink href={p.pdfUrl} external>
                    <FileText className="h-4 w-4" aria-hidden /> PDF
                  </ButtonLink>
                )}
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-6">
              <PaperPreview />
              <TextLink href="/projects/active-colloid-tracking">See the CV pipeline</TextLink>
            </div>
          </Reveal>
        ))}
      </Section>
      <ContactCta />
    </>
  );
}
