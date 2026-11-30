import type { Content, Placeholder } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isPlaceholder<T>(value: Content<T>): value is Placeholder {
  return typeof value === "object" && value !== null && "placeholder" in value;
}
