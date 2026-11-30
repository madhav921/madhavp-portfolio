import type { Metadata } from "next";
import { projectCategories, sortedProjects } from "@/data/projects";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { FilterItem, ProjectFilter } from "@/components/projects/ProjectFilter";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCta } from "@/components/contact/ContactCta";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Penukonda Madhav — agentic incident triage, serverless AI identity, open-source financial parsing, 3D vision and robotics, edge-AI diagnostics and research.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Section className="pt-32 sm:pt-36">
        <SectionHeading
          as="h1"
          id="03"
          eyebrow="Projects"
          title="Things I’ve built, end to end."
          description="Each project has a case study with the problem, architecture, engineering decisions and results. Images are original technical illustrations unless marked as screenshots."
        />
        <ProjectFilter categories={projectCategories}>
          {sortedProjects.map((p, i) => (
            <FilterItem key={p.slug} categories={p.categories}>
              <ProjectCard project={p} priority={i < 2} headingLevel="h2" />
            </FilterItem>
          ))}
        </ProjectFilter>
      </Section>
      <ContactCta />
    </>
  );
}
