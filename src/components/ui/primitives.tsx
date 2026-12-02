import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

/** Small uppercase mono label — the "HUD" section identifier. */
export function Eyebrow({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-fg-subtle",
        className,
      )}
    >
      {id && <span className="text-accent">{id}</span>}
      {id && <span aria-hidden className="h-px w-6 bg-line-strong" />}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  action,
  as: Tag = "h2",
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Eyebrow id={id}>{eyebrow}</Eyebrow>
        <Tag
          className={cn(
            "mt-4 font-semibold tracking-tight text-fg text-balance",
            Tag === "h1" ? "text-4xl sm:text-5xl md:text-6xl" : "text-3xl sm:text-4xl",
          )}
        >
          {title}
        </Tag>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-fg-muted text-pretty sm:text-lg">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Section({
  className,
  children,
  id,
  labelledBy,
}: {
  className?: string;
  children: ReactNode;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 sm:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "tag-hover inline-flex items-center gap-1.5 rounded-md border border-line bg-white/[0.02] px-2 py-1 font-mono text-[11px] leading-none text-fg-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "btn-shine bg-accent text-[#03201d] hover:bg-accent-strong shadow-[0_0_0_1px_rgba(67,217,200,0.4),0_10px_30px_-12px_rgba(67,217,200,0.6)]",
  secondary: "border border-line-strong bg-white/[0.03] text-fg hover:border-accent/60 hover:bg-accent-dim",
  ghost: "text-fg-muted hover:text-fg",
};

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-2";

export function ButtonLink({
  href,
  variant = "secondary",
  external,
  download,
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  download?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href">) {
  const cls = cn(base, variants[variant], className);
  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(
    "group inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-strong",
    className,
  );
  const inner = (
    <>
      {children}
      <ArrowUpRight
        aria-hidden
        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/**
 * Visible only in development: marks content that still has to be supplied.
 * Production builds render nothing.
 */
export function DevPlaceholder({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="rounded-lg border border-dashed border-gold/50 bg-gold/5 p-4 font-mono text-xs text-gold">
      <span className="font-semibold">PLACEHOLDER · </span>
      {children}
    </div>
  );
}

export function StatusDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block h-2 w-2 rounded-full bg-accent animate-pulse-dot", className)}
    />
  );
}

/**
 * Resume control: a download link when the PDF exists, otherwise a clearly
 * disabled pill carrying the "coming soon" message (never a broken link).
 */
export function ResumeButton({
  href,
  pendingMessage,
  label = "Resume",
  compact,
  className,
}: {
  href?: string;
  pendingMessage: string;
  label?: string;
  /** Short pending text for tight spaces (e.g. the nav bar). */
  compact?: boolean;
  className?: string;
}) {
  if (href) {
    return (
      <a href={href} download className={cn(base, variants.secondary, className)}>
        <DownloadIcon />
        {label}
      </a>
    );
  }
  return (
    <span
      role="note"
      aria-label={`${label}: ${pendingMessage}`}
      title={pendingMessage}
      className={cn(
        "inline-flex min-h-11 cursor-default items-center gap-2 rounded-lg border border-dashed border-line-strong px-4 text-sm text-fg-subtle",
        className,
      )}
    >
      <DownloadIcon />
      <span>
        {label} <span className="text-fg-subtle">· {compact ? "coming soon" : pendingMessage.replace(/^Resume\s*/i, "")}</span>
      </span>
    </span>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  );
}
