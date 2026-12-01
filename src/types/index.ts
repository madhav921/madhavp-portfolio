export type Url = string;

export interface SocialLinks {
  github?: Url;
  linkedin?: Url;
  /** Plain address, e.g. "name@example.com". Rendered as a mailto: link. */
  email?: string;
}

export interface Interest {
  title: string;
  description: string;
  icon: "cpu" | "mountain" | "run" | "boxing" | "video";
}

export interface Profile {
  brand: string;
  name: string;
  shortName: string;
  tagline: string;
  positioning: string;
  heroLabel: string;
  intro: string;
  identityTags: string[];
  location?: string;
  /** Only shown when explicitly set to true. */
  openToOpportunities: boolean;
  currentRole: { title: string; company: string; since: string };
  education: { degree: string; institution: string; years: string; graduation: string };
  primaryDomains: string[];
  socials: SocialLinks;
  resumePath: string;
  resumePendingMessage: string;
  siteUrl: string;
  interests: Interest[];
  philosophy: { title: string; body: string }[];
}

export interface AchievementGroup {
  title: string;
  items: string[];
}

export interface Experience {
  slug: string;
  company: string;
  shortName: string;
  /** Path to an official logo in /public. Leave undefined to render the wordmark. */
  companyLogo?: string;
  companyWebsite?: Url;
  designation: string;
  startDate: string; // YYYY-MM
  endDate?: string; // YYYY-MM, undefined = present
  location?: string;
  type: "Full-time" | "Internship";
  summary: string;
  responsibilities?: string[];
  achievementGroups: AchievementGroup[];
  technologies: string[];
  /** Verified related links (code, reports). */
  links?: { label: string; href: Url }[];
  primary?: boolean;
}

export type ProjectCategory =
  | "Agentic AI"
  | "AI / ML"
  | "Computer Vision"
  | "Software Engineering"
  | "Embedded / Robotics"
  | "Research";

export interface ArchNode {
  label: string;
  detail?: string;
}

export interface ArchStage {
  label: string;
  nodes: ArchNode[];
}

export interface Architecture {
  caption: string;
  stages: ArchStage[];
  /** Optional side-channel / supporting components. */
  supporting?: ArchNode[];
}

export interface Metric {
  value: string;
  label: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  /** true when the image is an illustration rather than a real screenshot */
  illustrative: boolean;
}

/**
 * A value that is still missing. Rendered as a visible, editable placeholder
 * in development and hidden from production builds.
 */
export interface Placeholder {
  placeholder: string;
}

export type Content<T> = T | Placeholder;

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  categories: ProjectCategory[];
  context?: string;
  coverImage: string;
  coverAlt: string;
  gallery: GalleryImage[];
  technologies: string[];
  metrics: Metric[];
  highlights: string[];
  overview: string;
  problem: Content<string>;
  whyItMatters: Content<string>;
  solution: Content<string>;
  architecture: Architecture;
  implementation: Content<string[]>;
  decisions: Content<{ title: string; body: string }[]>;
  challenges: Content<string[]>;
  results: string[];
  githubUrl?: Url;
  /** Overrides the "GitHub" button label, e.g. "GitHub (team repo)". */
  githubLabel?: string;
  /** Extra verified links: reports, decks, papers. */
  resources?: { label: string; href: Url }[];
  liveDemoUrl?: Url;
  documentationUrl?: Url;
  packageUrl?: Url;
  paperUrl?: Url;
  videoUrl?: Url;
  writeupUrl?: Url;
  install?: string[];
  installNote?: string;
  featured: boolean;
  order: number;
}

export interface SkillItem {
  name: string;
  /** simple-icons export name, e.g. "siPython" */
  icon?: string;
  /** depth signal — "core" items are used daily / in production work */
  depth?: "core" | "working";
}

export interface SkillGroup {
  title: string;
  description: string;
  items: SkillItem[];
}

export type MedalTier = "gold" | "silver" | "bronze";

export interface Award {
  tier: MedalTier;
  event: string;
  title: string;
  description?: string;
  /** Case study for this award, if any. */
  projectSlug?: string;
}

export interface Leadership {
  role: string;
  /** Optional link to a related case study. */
  projectSlug?: string;
  organization: string;
  years: string;
  points: string[];
  focus: string[];
}

export interface Publication {
  title: string;
  journal: string;
  publisher: string;
  authors: string[];
  highlightAuthor: string;
  date?: string;
  doi?: string;
  paperUrl?: Url;
  preprintUrl?: Url;
  pdfUrl?: Url;
  abstract: string;
  contribution: string[];
  keywords: string[];
}
