import { ArrowRight, Download } from "lucide-react";
import { getLinks } from "@/lib/site";
import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { SocialIconRow } from "./SocialLinks";

export function ContactCta() {
  const links = getLinks();
  return (
    <section aria-labelledby="cta-title" className="pb-20 pt-4 sm:pb-24">
      <Container>
        <div className="hud-corners relative overflow-hidden rounded-2xl border border-line bg-bg-elev px-6 py-14 text-center sm:px-12">
          <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-80" />
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-64 w-[560px] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative">
            <Eyebrow className="justify-center">Open channel</Eyebrow>
            <h2 id="cta-title" className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-fg text-balance sm:text-5xl">
              Have an interesting engineering challenge?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-fg-muted">
              Applied AI, agentic systems, platform or embedded work — I’m happy to talk.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact" variant="primary">
                Get in touch <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              {links.resume && (
                <ButtonLink href={links.resume} download>
                  <Download className="h-4 w-4" aria-hidden /> Resume
                </ButtonLink>
              )}
            </div>
            <SocialIconRow className="mt-8 justify-center" />
          </div>
        </div>
      </Container>
    </section>
  );
}
