import Link from "next/link";
import { profile } from "@/data/profile";
import { navItems } from "@/lib/site";
import { Container } from "@/components/ui/primitives";
import { SocialIconRow } from "@/components/contact/SocialLinks";

export function SiteFooter() {
  return (
    <footer className="relative mt-12 border-t border-line">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="font-mono text-sm font-semibold tracking-[0.18em] text-fg">{profile.brand}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted">{profile.tagline}</p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">
            {profile.positioning}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navItems.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="text-fg-muted transition-colors hover:text-fg">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SocialIconRow />
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 font-mono text-[11px] text-fg-subtle sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>
          Press <kbd className="rounded border border-line px-1">⌘/Ctrl K</kbd> to navigate
        </span>
      </Container>
    </footer>
  );
}
