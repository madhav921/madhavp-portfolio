import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Consistent logo container. Renders the official logo when a verified file
 * is configured; otherwise a clean wordmark (never an approximated logo).
 */
export function CompanyMark({
  name,
  shortName,
  logo,
  size = "md",
  highlight,
}: {
  name: string;
  shortName: string;
  logo?: string;
  size?: "sm" | "md" | "lg";
  highlight?: boolean;
}) {
  const dims = { sm: "h-10 w-10 text-[10px]", md: "h-14 w-14 text-xs", lg: "h-20 w-20 text-sm" }[size];
  return (
    <div
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-xl border bg-[#0b0f12]",
        highlight ? "border-accent/50 shadow-[0_0_24px_-8px_rgba(67,217,200,0.5)]" : "border-line-strong",
        dims,
      )}
      title={name}
    >
      {logo ? (
        <Image src={logo} alt={`${name} logo`} fill sizes="80px" className="object-contain p-2" />
      ) : (
        <span
          aria-label={name}
          role="img"
          className={cn(
            "font-mono font-semibold tracking-[0.12em]",
            highlight ? "text-accent" : "text-fg",
          )}
        >
          {shortName}
        </span>
      )}
    </div>
  );
}
