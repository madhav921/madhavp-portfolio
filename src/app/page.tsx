import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Boxes,
  Cpu,
  Download,
  Dumbbell,
  Eye,
  Mountain,
  Swords,
  Video,
} from "lucide-react";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { experience, formatRange } from "@/data/experience";
import { awards } from "@/data/achievements";
import { publications } from "@/data/publications";
import { getLinks } from "@/lib/site";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Section,
  SectionHeading,
  StatusDot,
  Tag,
  TextLink,
} from "@/components/ui/primitives";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CompanyMark } from "@/components/experience/CompanyMark";
import { Medal, medalLabel } from "@/components/achievements/Medal";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ContactCta } from "@/components/contact/ContactCta";
import type { Interest } from "@/types";

const interestIcon: Record<Interest["icon"], React.ReactNode> = {
  cpu: <Cpu className="h-5 w-5" aria-hidden />,
  mountain: <Mountain className="h-5 w-5" aria-hidden />,
  run: <Dumbbell className="h-5 w-5" aria-hidden />,
  boxing: <Swords className="h-5 w-5" aria-hidden />,
  video: <Video className="h-5 w-5" aria-hidden />,
};

const capabilities = [
  {
    icon: <Boxes className="h-5 w-5" aria-hidden />,
    title: "Software & Platform Engineering",
    body: "RTOS scheduling and memory layout on Cortex-M/R MCUs, automotive Ethernet bring-up, CI/CD diagnostics and cloud services deployed with Terraform and Docker.",
    tech: ["C/C++", "FreeRTOS", "gPTP / AVTP", "Terraform", "Docker", "NestJS"],
    href: "/experience",
    cta: "See platform work",
  },
  {
    icon: <Bot className="h-5 w-5" aria-hidden />,
    title: "Applied AI & Agentic Systems",
    body: "Multi-agent incident triage over MCP tools, RAG copilots, VLM-driven digital twins and edge-deployed multimodal pipelines.",
    tech: ["MCP", "LLM orchestration", "RAG", "Qwen-VL", "Bedrock", "ONNX"],
    href: "/projects/incident-triage",
    cta: "See agentic projects",
  },
  {
    icon: <Eye className="h-5 w-5" aria-hidden />,
    title: "Computer Vision, ML & Research",
    body: "Biometric identification, 3D point-cloud perception, thermal-imaging diagnostics, EEG time-series ML and published soft-matter research.",
    tech: ["YOLOv8", "CLIP", "PointNet", "OpenCV", "XGBoost", "PyTorch"],
    href: "/projects",
    cta: "See ML projects",
  },
];

export default function HomePage() {
  const links = getLinks();
  const [jlr, ...internships] = experience;
  const pub = publications[0];

  return (
    <>
      {/* A — HERO */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-32">
        <div aria-hidden className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        />
        <Container className="relative grid items-center gap-12 pb-20 lg:grid-cols-[1.25fr_1fr] lg:pb-28">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elev/80 px-3 py-1.5 font-mono text-[11px] text-fg-muted">
                <StatusDot />
                {profile.openToOpportunities ? "Open to opportunities" : "Systems online"}
                {profile.location && <span className="text-fg-subtle">· {profile.location}</span>}
              </span>
            </div>
            <Eyebrow className="mt-7">{profile.heroLabel}</Eyebrow>
            <h1
              id="hero-title"
              className="mt-5 text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-fg text-balance sm:text-6xl lg:text-[4.1rem]"
            >
              Building intelligent systems.{" "}
              <span className="bg-gradient-to-r from-accent to-accent-strong bg-clip-text text-transparent">
                Engineering what comes next.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty">{profile.intro}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
              {profile.identityTags.map((t) => (
                <li key={t}>
                  <Tag className="px-2.5 py-1.5 text-[12px] text-fg">{t}</Tag>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/projects" variant="primary">
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </ButtonLink>
              {links.resume && (
                <ButtonLink href={links.resume} download>
                  <Download className="h-4 w-4" aria-hidden />
                  Download Resume
                </ButtonLink>
              )}
              <ButtonLink href="/contact" variant="ghost">
                Let’s Connect
              </ButtonLink>
            </div>

            <ul className="mt-8 flex items-center gap-5 text-sm text-fg-muted">
              {links.linkedin && (
                <li>
                  <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-fg">
                    <LinkedinIcon /> LinkedIn
                  </a>
                </li>
              )}
              {links.github && (
                <li>
                  <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-fg">
                    <GithubIcon /> GitHub
                  </a>
                </li>
              )}
              {links.email && (
                <li>
                  <a href={links.email} className="inline-flex min-h-11 items-center gap-2 hover:text-fg">
                    Email
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-[440px] lg:ml-auto">
            <HeroVisual />
          </div>
        </Container>

        {/* B — PROFESSIONAL SNAPSHOT */}
        <Container className="relative pb-6">
          <h2 className="sr-only">Professional snapshot</h2>
          <dl className="hud-corners card grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {[
              { k: "Organization", v: profile.currentRole.company },
              { k: "Designation", v: profile.currentRole.title },
              { k: "Education", v: `${profile.education.degree}, IIT Kanpur` },
              { k: "Graduation", v: profile.education.graduation },
              { k: "Domains", v: profile.primaryDomains.join(" · ") },
            ].map((row, i) => (
              <div key={row.k} className={`px-5 py-5 ${i % 2 === 1 ? "sm:border-l sm:border-line lg:border-l-0" : ""} ${i > 1 ? "sm:border-t sm:border-line lg:border-t-0" : ""}`}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">{row.k}</dt>
                <dd className="mt-2 text-sm font-medium leading-snug text-fg">{row.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* C — WHAT I WORK ON */}
      <Section labelledBy="capabilities-title">
        <SectionHeading
          id="01"
          eyebrow="Capabilities"
          title={<span id="capabilities-title">What I work on</span>}
          description="Three areas that overlap in most of what I build — from firmware timing budgets to agent tool design."
        />
        <Stagger className="grid gap-5 md:grid-cols-3">
          {capabilities.map((c) => (
            <StaggerItem key={c.title} className="card card-hover group relative flex flex-col p-6">
              <span className="grid h-11 w-11 place-items-center rounded-lg border border-accent/30 bg-accent-dim text-accent">
                {c.icon}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-fg">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{c.body}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {c.tech.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <TextLink href={c.href}>{c.cta}</TextLink>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* D — FEATURED PROJECTS */}
      <Section labelledBy="featured-title" className="border-t border-line">
        <SectionHeading
          id="02"
          eyebrow="Selected work"
          title={<span id="featured-title">Featured projects</span>}
          description="Case studies with architecture, decisions and verified outcomes."
          action={<TextLink href="/projects">All projects</TextLink>}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.slice(0, 1).map((p) => (
            <Reveal key={p.slug} className="md:col-span-2">
              <ProjectCard project={p} variant="wide" priority />
            </Reveal>
          ))}
          {featuredProjects.slice(1, 5).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* E — EXPERIENCE PREVIEW */}
      <Section labelledBy="experience-title" className="border-t border-line">
        <SectionHeading
          id="03"
          eyebrow="Career"
          title={<span id="experience-title">Professional experience</span>}
          action={<TextLink href="/experience">Full experience</TextLink>}
        />
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="hud-corners card relative overflow-hidden p-6 sm:p-8">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="flex items-start gap-5">
              <CompanyMark name={jlr.company} shortName={jlr.shortName} logo={jlr.companyLogo} size="lg" highlight />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Current · {jlr.type}</p>
                <h3 className="mt-1 text-2xl font-semibold text-fg">{jlr.company}</h3>
                <p className="text-fg-muted">{jlr.designation}</p>
                <p className="mt-1 font-mono text-xs text-fg-subtle">
                  {formatRange(jlr.startDate, jlr.endDate)} · {jlr.location}
                </p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-fg-muted">{jlr.summary}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {jlr.achievementGroups.map((g) => (
                <li key={g.title} className="rounded-lg border border-line bg-white/[0.015] p-4">
                  <p className="text-sm font-medium text-fg">{g.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-fg-subtle">{g.items[0]}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="grid gap-5">
            {internships.map((e, i) => (
              <Reveal key={e.slug} delay={0.05 * (i + 1)} className="card card-hover flex items-start gap-4 p-5">
                <CompanyMark name={e.company} shortName={e.shortName} logo={e.companyLogo} />
                <div className="min-w-0">
                  <h3 className="font-semibold text-fg">{e.company}</h3>
                  <p className="text-sm text-fg-muted">{e.designation}</p>
                  <p className="mt-1 font-mono text-xs text-fg-subtle">{formatRange(e.startDate, e.endDate)}</p>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{e.achievementGroups[0].items[0]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* F — EDUCATION & ACHIEVEMENTS */}
      <Section labelledBy="edu-title" className="border-t border-line">
        <SectionHeading
          id="04"
          eyebrow="Foundation"
          title={<span id="edu-title">Education & achievements</span>}
          action={<TextLink href="/achievements">All achievements</TextLink>}
        />
        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal className="card relative overflow-hidden p-6 lg:row-span-2">
            <div className="flex items-center gap-4">
              <CompanyMark name="IIT Kanpur" shortName="IITK" size="lg" highlight />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Education</p>
                <h3 className="mt-1 text-lg font-semibold leading-snug text-fg">{profile.education.institution}</h3>
              </div>
            </div>
            <p className="mt-5 text-fg">{profile.education.degree}</p>
            <p className="font-mono text-xs text-fg-subtle">{profile.education.years}</p>
            <ul className="mt-5 space-y-2 text-sm text-fg-muted">
              <li>· Team Head, Team Humanoid (2021–2023)</li>
              <li>· Three Inter IIT Tech Meet medals</li>
              <li>· Co-author, Physics of Fluids publication</li>
            </ul>
          </Reveal>
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={0.05 * i} className="card card-hover flex items-center gap-4 p-5">
              <Medal tier={a.tier} size={52} />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">
                  {medalLabel(a.tier)} · {a.event}
                </p>
                <h3 className="mt-1 text-sm font-medium leading-snug text-fg">{a.title}</h3>
              </div>
            </Reveal>
          ))}
          <Reveal className="card card-hover relative flex items-center gap-4 p-5">
            <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-lg border border-line-strong bg-white/[0.02] font-mono text-[10px] text-accent">
              AIP
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">Publication · {pub.journal}</p>
              <h3 className="mt-1 text-sm font-medium leading-snug text-fg">
                <Link href="/research" className="after:absolute after:inset-0">
                  {pub.title}
                </Link>
              </h3>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* G — BEYOND ENGINEERING */}
      <Section labelledBy="beyond-title" className="border-t border-line">
        <SectionHeading
          id="05"
          eyebrow="Off the clock"
          title={<span id="beyond-title">Beyond engineering</span>}
        />
        <Stagger as="ul" className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {profile.interests.map((it) => (
            <StaggerItem as="li" key={it.title} className="card p-5">
              <span className="text-accent">{interestIcon[it.icon]}</span>
              <h3 className="mt-4 text-sm font-semibold text-fg">{it.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-fg-subtle">{it.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* H — CONTACT CTA */}
      <ContactCta />
    </>
  );
}
