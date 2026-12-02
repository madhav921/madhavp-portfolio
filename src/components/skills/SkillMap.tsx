import { skillMap } from "@/data/skillmap";
import { projects } from "@/data/projects";
import { experience, formatRange } from "@/data/experience";
import { SkillBlocks, type SkillBlockData } from "./SkillBlocks";

const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
const roleBySlug = new Map(experience.map((e) => [e.slug, e]));

/**
 * Evidence-based skill map. The server resolves every project / role slug into
 * the small amount of display data the interactive blocks need, so the client
 * bundle never ships the full content files.
 */
export function SkillMap() {
  const data: SkillBlockData[] = skillMap.map((area) => ({
    id: area.id,
    icon: area.icon,
    title: area.title,
    summary: area.summary,
    tier: area.tier,
    tools: area.tools,
    projects: area.projects.flatMap((slug) => {
      const p = projectBySlug.get(slug);
      return p ? [{ slug, title: p.title, subtitle: p.subtitle }] : [];
    }),
    roles: area.roles.flatMap((slug) => {
      const r = roleBySlug.get(slug);
      return r
        ? [{ slug, company: r.company, designation: r.designation, range: formatRange(r.startDate, r.endDate) }]
        : [];
    }),
  }));
  return <SkillBlocks areas={data} />;
}
