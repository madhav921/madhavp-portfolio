import { Reveal } from "@/components/animations/Reveal";
import { CompanyMark } from "./CompanyMark";
import { cn } from "@/lib/utils";

const milestones = [
  { when: "2020", title: "IIT Kanpur", detail: "B.Tech, Chemical Engineering", mark: "IITK", kind: "edu" },
  { when: "2021 – 2023", title: "Team Humanoid", detail: "Team Head · AI & Electronics", mark: "HUM", kind: "lead" },
  { when: "Dec 2022 – Apr 2023", title: "FrinksAI", detail: "Computer Vision Research Intern", mark: "FAI", kind: "intern" },
  { when: "May – Jul 2023", title: "Dr. Reddy’s", detail: "Data Science Intern · EEG ML", mark: "DRL", kind: "intern" },
  { when: "Dec 2023 – Feb 2024", title: "Brilliant Mode", detail: "AI Software Engineer Intern", mark: "BM", kind: "intern" },
  { when: "From 2024", title: "Active-matter research", detail: "CV pipeline → Physics of Fluids", mark: "RES", kind: "research" },
  { when: "Jul 2024 – now", title: "Jaguar Land Rover", detail: "Software Engineer (SDE-2)", mark: "JLR", kind: "now" },
] as const;

/**
 * IIT Kanpur → research / internships → Jaguar Land Rover.
 * Horizontal on large screens, vertical on mobile.
 */
export function CareerTimeline() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-line-strong via-accent/50 to-accent lg:left-0 lg:right-0 lg:top-[27px] lg:bottom-auto lg:h-px lg:w-auto lg:bg-gradient-to-r"
      />
      <ol className="relative grid gap-6 lg:grid-cols-7 lg:gap-4">
        {milestones.map((m, i) => {
          const now = m.kind === "now";
          return (
            <Reveal as="li" key={m.title} delay={i * 0.06} className="flex gap-4 lg:flex-col lg:gap-4">
                <CompanyMark name={m.title} shortName={m.mark} highlight={now || m.kind === "edu"} />
                <div className={cn("pt-1 lg:pt-0", now && "lg:pr-0")}>
                  <p className={cn("font-mono text-[11px] uppercase tracking-[0.16em]", now ? "text-accent" : "text-fg-subtle")}>
                    {m.when}
                  </p>
                  <p className="mt-1 font-semibold text-fg">{m.title}</p>
                  <p className="text-sm leading-snug text-fg-muted">{m.detail}</p>
                </div>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}
