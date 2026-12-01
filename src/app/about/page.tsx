import type { Metadata } from "next";
import { Cpu, Dumbbell, Mountain, Swords, Video } from "lucide-react";
import { profile } from "@/data/profile";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";
import { CareerTimeline } from "@/components/experience/CareerTimeline";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ContactCta } from "@/components/contact/ContactCta";
import { HeroVisual } from "@/components/hero/HeroVisual";
import type { Interest } from "@/types";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Penukonda Madhav — IIT Kanpur graduate and Software Engineer at Jaguar Land Rover connecting research, applied AI and platform engineering.",
  alternates: { canonical: "/about" },
};

const interestIcon: Record<Interest["icon"], React.ReactNode> = {
  cpu: <Cpu className="h-5 w-5" aria-hidden />,
  mountain: <Mountain className="h-5 w-5" aria-hidden />,
  run: <Dumbbell className="h-5 w-5" aria-hidden />,
  boxing: <Swords className="h-5 w-5" aria-hidden />,
  video: <Video className="h-5 w-5" aria-hidden />,
};

const chapters = [
  {
    tag: "Foundation",
    title: "Engineering at IIT Kanpur",
    body: "A B.Tech in Chemical Engineering (2020–2024) trained me to model physical systems and reason from first principles. Most of my building, though, happened outside the classroom — leading Team Humanoid’s AI and electronics subsystem and competing at the Inter IIT Tech Meets.",
  },
  {
    tag: "Vision & research",
    title: "Making cameras measure things",
    body: "Computer vision became the thread: RGB-D perception and gesture recognition on a humanoid, port detection and pose estimation for a Gold-winning robotic EV-charging arm, LiDAR point clouds with PointNet, and an OpenCV pipeline that turned microscopy video into particle trajectories for a Physics of Fluids paper.",
  },
  {
    tag: "Applied ML",
    title: "From models to products",
    body: "Internships took that into production settings — EEG seizure detection and forecasting at Dr. Reddy’s, and asynchronous GenAI microservices with GPT-4, LLaMA and Stable Diffusion at Brilliant Mode.",
  },
  {
    tag: "Platforms",
    title: "Software that runs a vehicle",
    body: "At Jaguar Land Rover I moved closer to the metal: FreeRTOS scheduling and memory layout on Cortex-M/R MCUs, vehicle Ethernet bring-up with gPTP and IEEE 1722 AVTP, and CI/CD diagnostics for faster bring-up.",
  },
  {
    tag: "Intelligent systems",
    title: "Where it all connects",
    body: "Today the pieces meet: digital twins streaming telemetry to VLMs, edge-deployed multimodal pipelines, forecasting and risk platforms, and agentic systems that investigate problems with real tools. Reliable systems engineering, with intelligence on top.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section className="pt-32 sm:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading
              as="h1"
              id="01"
              eyebrow="About"
              title="An engineer who likes the whole stack — from firmware to agents."
              description={`I’m ${profile.name}. ${profile.currentRole.title} at ${profile.currentRole.company} since ${profile.currentRole.since}, and an IIT Kanpur graduate. I build systems where software engineering, embedded platforms and applied AI meet.`}
            />
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="card p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">Now</dt>
                <dd className="mt-2 text-fg">{profile.currentRole.title}</dd>
                <dd className="text-sm text-fg-muted">
                  {profile.currentRole.company} · {profile.currentRole.since} – Present
                </dd>
              </div>
              <div className="card p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">Education</dt>
                <dd className="mt-2 text-fg">{profile.education.degree}</dd>
                <dd className="text-sm text-fg-muted">IIT Kanpur · {profile.education.years}</dd>
              </div>
            </dl>
          </div>
          <div className="mx-auto hidden w-full max-w-[380px] lg:block">
            <HeroVisual />
          </div>
        </div>
      </Section>

      <Section className="border-t border-line" labelledBy="journey-title">
        <SectionHeading id="02" eyebrow="Journey" title={<span id="journey-title">The path so far</span>} />
        <CareerTimeline />
      </Section>

      <Section className="border-t border-line" labelledBy="story-title">
        <SectionHeading
          id="03"
          eyebrow="Story"
          title={<span id="story-title">One engineering identity, five chapters</span>}
        />
        <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {chapters.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.06} className="card relative flex flex-col p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, "0")} · {c.tag}
                </p>
                <h3 className="mt-3 font-semibold leading-snug text-fg">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{c.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-line" labelledBy="philosophy-title">
        <SectionHeading
          id="04"
          eyebrow="Principles"
          title={<span id="philosophy-title">Engineering philosophy</span>}
        />
        <Stagger as="ul" className="grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {profile.philosophy.map((p, i) => (
            <StaggerItem as="li" key={p.title} className="bg-bg-elev p-6">
              <p className="font-mono text-xs text-accent">P{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-semibold text-fg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section className="border-t border-line" labelledBy="interests-title">
        <SectionHeading
          id="05"
          eyebrow="Personal"
          title={<span id="interests-title">Outside of work</span>}
          description="The things that keep me curious, rested and occasionally sore."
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
        <Container className="mt-10 px-0 sm:px-0">
          <TextLink href="/experience">Continue to experience</TextLink>
        </Container>
      </Section>

      <ContactCta />
    </>
  );
}
