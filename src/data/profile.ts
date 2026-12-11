import type { Profile } from "@/types";

/**
 * Single source of truth for identity, links and site-wide copy.
 *
 * ⚠ VERIFY BEFORE LAUNCH
 *  - socials.email is intentionally unset. Fill it in and the email buttons
 *    appear everywhere automatically.
 *  - siteUrl: set NEXT_PUBLIC_SITE_URL in Vercel once the domain is final.
 *  - Until public/resume/Madhav_Penukonda_Resume.pdf exists, resume buttons show
 *    `resumePendingMessage` instead of a download link.
 */
export const profile: Profile = {
  brand: "MADHAV.P",
  name: "Penukonda Madhav",
  shortName: "Madhav",
  tagline: "Building intelligent systems. Engineering what comes next.",
  positioning: "Software Engineer | Applied AI & Agentic Systems | Backend & Cloud",
  heroLabel: "Software Engineer / Applied AI / Agentic Systems",
  intro:
    "I’m Madhav, a Software Engineer at Jaguar Land Rover and an IIT Kanpur graduate. I build applied AI systems — computer vision, LLM agents and forecasting — and the backend and cloud platforms that run them in production. At JLR I also work on vehicle platform software: MCU bring-up, FreeRTOS and automotive Ethernet.",
  identityTags: [
    "Applied AI & Computer Vision",
    "Agentic AI & LLM Systems",
    "Backend & Cloud Platforms",
  ],
  location: "Bengaluru, India",
  openToOpportunities: false,
  currentRole: {
    title: "Software Engineer (SDE-2)",
    company: "Jaguar Land Rover",
    since: "July 2024",
  },
  education: {
    degree: "B.Tech, Chemical Engineering",
    institution: "Indian Institute of Technology Kanpur",
    years: "2020 – 2024",
    graduation: "2024",
  },
  primaryDomains: ["Applied AI / ML", "Agentic & LLM systems", "Backend & cloud", "Embedded & vehicle networking"],
  socials: {
    github: "https://github.com/madhav921",
    linkedin: "https://www.linkedin.com/in/madhav-penukonda-7b60b61bb/",
    email: undefined, // e.g. "madhav@example.com"
  },
  resumePath: "/resume/Madhav_Penukonda_Resume.pdf",
  /** Shown in place of the download button until the PDF is added. */
  resumePendingMessage: "Resume will be uploaded soon",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://madhavp-portfolio.vercel.app",
  interests: [
    {
      title: "Technology & learning",
      description: "Reading papers, trying new tools and building small experiments.",
      icon: "cpu",
    },
    {
      title: "Trekking & travelling",
      description: "Mountain trails, monsoon treks and long trips on the road.",
      icon: "mountain",
    },
    {
      title: "Running & fitness",
      description: "Consistent training as a counterweight to desk work.",
      icon: "run",
    },
    {
      title: "MMA & combat sports",
      description: "Boxing and martial-arts training for discipline and focus.",
      icon: "boxing",
    },
    {
      title: "Video creation & editing",
      description: "Shooting, cutting and telling stories with video.",
      icon: "video",
    },
  ],
  philosophy: [
    {
      title: "Understand the underlying problem",
      body: "Start from the failure mode or the user need, not from the tool.",
    },
    {
      title: "Build reliable, maintainable systems",
      body: "Software that keeps working after the demo — observable, testable, boring in the right places.",
    },
    {
      title: "Design modular architectures",
      body: "Clear boundaries between components so pieces can be replaced as models and hardware change.",
    },
    {
      title: "Prioritize measurable outcomes",
      body: "Accuracy, latency, memory, time saved — decide what moves and measure it.",
    },
    {
      title: "Combine research with engineering",
      body: "Use research to choose the right approach and engineering to make it ship.",
    },
    {
      title: "Keep learning and experimenting",
      body: "From fluid dynamics to vision models to agents — new domains are the fun part.",
    },
  ],
};
