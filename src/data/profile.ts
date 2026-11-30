import type { Profile } from "@/types";

/**
 * Single source of truth for identity, links and site-wide copy.
 *
 * ⚠ VERIFY BEFORE LAUNCH
 *  - socials.linkedin and socials.email are intentionally unset: they could not
 *    be verified. Fill them in and the buttons appear everywhere automatically.
 *  - siteUrl: set NEXT_PUBLIC_SITE_URL in Vercel once the domain is final.
 *  - The resume download appears automatically once
 *    public/resume/Madhav_Penukonda_Resume.pdf exists.
 */
export const profile: Profile = {
  brand: "MADHAV.P",
  name: "Penukonda Madhav",
  shortName: "Madhav",
  tagline: "Building intelligent systems. Engineering what comes next.",
  positioning: "Software Engineer | AI & Agentic Systems | Embedded & Platform Engineering",
  heroLabel: "Software Engineer / AI Systems / Platform Engineering",
  intro:
    "I’m Madhav, a Software Engineer at Jaguar Land Rover and an IIT Kanpur graduate. I work across software platforms, embedded systems and applied AI — building intelligent, reliable systems that connect engineering with real-world applications.",
  identityTags: [
    "Software & Platform Engineering",
    "AI & Agentic Systems",
    "Embedded & Automotive Systems",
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
  primaryDomains: ["AI / ML", "Software platforms", "Embedded systems", "Networking"],
  socials: {
    github: "https://github.com/madhav921",
    linkedin: undefined, // e.g. "https://www.linkedin.com/in/<handle>/"
    email: undefined, // e.g. "madhav@example.com"
  },
  resumePath: "/resume/Madhav_Penukonda_Resume.pdf",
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
      body: "From fluid dynamics to vehicle networks to agents — new domains are the fun part.",
    },
  ],
};
