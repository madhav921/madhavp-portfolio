import type { Metadata, Viewport } from "next";
import "./globals.css";
import { inter, jetbrains } from "@/lib/fonts";
import { profile } from "@/data/profile";
import { sortedProjects } from "@/data/projects";
import { experience } from "@/data/experience";
import { getLinks, navItems, siteUrl } from "@/lib/site";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { CommandPalette } from "@/components/navigation/CommandPalette";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { JsonLd } from "@/components/layout/JsonLd";
import { PointerFX } from "@/components/animations/PointerFX";

const description =
  "Penukonda Madhav — Software Engineer (SDE-2) at Jaguar Land Rover and IIT Kanpur graduate, building applied AI, agentic LLM systems and the backend and cloud platforms behind them.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.brand} — ${profile.name} · Software Engineer`,
    template: `%s · ${profile.brand}`,
  },
  description,
  applicationName: profile.brand,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Penukonda Madhav",
    "Madhav",
    "Software Engineer",
    "Jaguar Land Rover",
    "IIT Kanpur",
    "AI engineer",
    "Agentic AI",
    "MCP",
    "Backend engineering",
    "Machine learning",
    "Computer vision",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: profile.brand,
    title: `${profile.brand} — ${profile.name}`,
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.brand} — ${profile.name}`,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#07090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const links = getLinks();
  const sameAs = [profile.socials.github, profile.socials.linkedin].filter(Boolean) as string[];

  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            alternateName: profile.brand,
            url: siteUrl,
            jobTitle: profile.currentRole.title,
            worksFor: { "@type": "Organization", name: profile.currentRole.company, url: experience[0].companyWebsite },
            alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.institution, url: "https://www.iitk.ac.in/" },
            address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
            knowsAbout: ["Applied AI", "Computer vision", "Agentic AI", "LLM systems", "Backend engineering", "Cloud (AWS)", "Time-series forecasting"],
            ...(sameAs.length ? { sameAs } : {}),
          }}
        />
        <MotionProvider>
          <ScrollProgress />
          <PointerFX />
          <SiteHeader brand={profile.brand} items={navItems} resumeHref={links.resume} resumePendingMessage={profile.resumePendingMessage} />
          <CommandPalette
            resumeHref={links.resume}
            github={links.github}
            linkedin={links.linkedin}
            email={links.email}
            projects={sortedProjects.map((p) => ({ slug: p.slug, title: p.title }))}
          />
          <main id="main" className="relative">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
