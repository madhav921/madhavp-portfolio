import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { getLinks } from "@/lib/site";
import { DevPlaceholder, Section, SectionHeading, StatusDot } from "@/components/ui/primitives";
import { ContactList } from "@/components/contact/SocialLinks";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Penukonda Madhav — email, LinkedIn, GitHub and resume.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const links = getLinks();
  const missing = [
    !links.email && "email (profile.socials.email)",
    !links.linkedin && "LinkedIn URL (profile.socials.linkedin)",
    !links.resume && `resume PDF at public${profile.resumePath}`,
  ].filter(Boolean);

  return (
    <Section className="min-h-[70vh] pt-32 sm:pt-36">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading
            as="h1"
            id="07"
            eyebrow="Contact"
            title="Have an interesting engineering challenge?"
            description="Whether it’s applied AI, agentic systems, platform software or embedded work — reach out through any of the channels here."
          />
          <div className="card inline-flex items-center gap-3 px-4 py-3 font-mono text-xs text-fg-muted">
            <StatusDot />
            {profile.location ?? "India"} · IST (UTC+05:30)
          </div>
        </div>
        <div>
          <ContactList />
          {missing.length > 0 && (
            <div className="mt-4">
              <DevPlaceholder>Not yet configured: {missing.join(", ")}. Set them in src/data/profile.ts.</DevPlaceholder>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
