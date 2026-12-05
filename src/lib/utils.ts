import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ProjectStatus } from "@/types/portfolio";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getStatusBadgeStyle(status: ProjectStatus): string {
  switch (status) {
    case "Completed · Open Source":
      return "border-emerald-400/30 bg-emerald-400/10 text-emerald-300";
    case "Deployed (LGU)":
      return "border-sky-400/30 bg-sky-400/10 text-sky-300";
    case "In Development":
      return "border-violet-400/30 bg-violet-400/10 text-violet-300";
    case "Planned / Conceptual":
      return "border-amber-400/30 bg-amber-400/10 text-amber-300";
    default:
      return "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]";
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

