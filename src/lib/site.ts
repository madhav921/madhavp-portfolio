import fs from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";

export const navItems = [
  { href: "/", label: "Home", id: "00" },
  { href: "/about", label: "About", id: "01" },
  { href: "/experience", label: "Experience", id: "02" },
  { href: "/projects", label: "Projects", id: "03" },
  { href: "/skills", label: "Skills", id: "04" },
  { href: "/achievements", label: "Achievements", id: "05" },
  { href: "/research", label: "Research", id: "06" },
  { href: "/contact", label: "Contact", id: "07" },
] as const;

export const siteUrl = profile.siteUrl.replace(/\/$/, "");

/**
 * True only when the real resume PDF is present in /public. Checked at build
 * time so the download button never points at a missing file.
 */
export function hasResume(): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", profile.resumePath));
  } catch {
    return false;
  }
}

export interface LinkSet {
  resume?: string;
  github?: string;
  linkedin?: string;
  email?: string;
}

export function getLinks(): LinkSet {
  const { socials } = profile;
  return {
    resume: hasResume() ? profile.resumePath : undefined,
    github: socials.github,
    linkedin: socials.linkedin,
    email: socials.email ? `mailto:${socials.email}` : undefined,
  };
}

export const isDev = process.env.NODE_ENV !== "production";
