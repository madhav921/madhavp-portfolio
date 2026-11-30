import { Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { getLinks } from "@/lib/site";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/** Icon-only social row. Only renders links that are configured. */
export function SocialIconRow({ className }: { className?: string }) {
  const links = getLinks();
  const entries = [
    links.linkedin && { href: links.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="h-4 w-4" /> },
    links.github && { href: links.github, label: "GitHub", icon: <GithubIcon className="h-4 w-4" /> },
    links.email && { href: links.email, label: "Email", icon: <Mail className="h-4 w-4" aria-hidden /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];

  if (!entries.length) return null;
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {entries.map((e) => (
        <li key={e.label}>
          <a
            href={e.href}
            aria-label={e.label}
            {...(e.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="grid h-11 w-11 place-items-center rounded-lg border border-line text-fg-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            {e.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Larger labelled contact list used on the contact page and CTA panel. */
export function ContactList({ className }: { className?: string }) {
  const links = getLinks();
  const rows = [
    links.email && {
      href: links.email,
      label: "Email",
      value: links.email.replace("mailto:", ""),
      icon: <Mail className="h-5 w-5" aria-hidden />,
    },
    links.linkedin && {
      href: links.linkedin,
      label: "LinkedIn",
      value: links.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      icon: <LinkedinIcon className="h-5 w-5" />,
    },
    links.github && {
      href: links.github,
      label: "GitHub",
      value: links.github.replace(/^https?:\/\/(www\.)?/, ""),
      icon: <GithubIcon className="h-5 w-5" />,
    },
    {
      href: links.resume,
      label: "Resume",
      value: links.resume ? "Download PDF" : profile.resumePendingMessage,
      icon: <Download className="h-5 w-5" aria-hidden />,
      download: true,
    },
  ].filter(Boolean) as { href?: string; label: string; value: string; icon: React.ReactNode; download?: boolean }[];

  return (
    <ul className={cn("grid gap-3", className)}>
      {rows.map((r) => (
        <li key={r.label}>
          {!r.href ? (
            <div role="note" className="flex min-h-16 items-center gap-4 rounded-[var(--radius)] border border-dashed border-line-strong px-5 py-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line text-fg-subtle">{r.icon}</span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">{r.label}</span>
                <span className="block text-fg-muted">{r.value}</span>
              </span>
            </div>
          ) : (
          <a
            href={r.href}
            {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...(r.download ? { download: "" } : {})}
            className="card card-hover group flex min-h-16 items-center gap-4 px-5 py-4"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.02] text-accent">
              {r.icon}
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">{r.label}</span>
              <span className="block truncate text-fg">{r.value}</span>
            </span>
          </a>
          )}
        </li>
      ))}
    </ul>
  );
}
