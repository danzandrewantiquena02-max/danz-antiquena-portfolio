import Link from "next/link";
import { Mail, Lock } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { ProfileData } from "@/types/portfolio";

export function Footer({ profile }: { profile: ProfileData }) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] font-display text-xs font-bold text-[var(--text-primary)]">
              {profile.monogram || "DA"}
            </span>
            <span className="font-display text-base font-semibold text-[var(--text-primary)]">
              {profile.fullName}
            </span>
          </div>
          <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            {profile.headlinePrimary} {profile.headlineAccent} Built in {profile.location}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {profile.githubUrl ? (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : null}
          {profile.linkedinUrl ? (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          ) : null}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Lock className="h-3 w-3" />
            Admin
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)] px-4 py-4 text-center text-xs text-[var(--text-muted)]">
        © {year} {profile.fullName}. Crafted with Next.js, TypeScript &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
