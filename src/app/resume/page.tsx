import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { getPortfolioData } from "@/lib/store";
import { ResumeActions } from "@/components/resume-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Résumé & Curriculum Vitae",
  description:
    "Interactive and print-friendly résumé of Danz Andrew Antiqueña — Full-Stack Software Developer, Computer Engineer, GIS & Government Systems.",
};

export default async function ResumePage() {
  const data = await getPortfolioData();
  const { profile, about, experience, education, skills, projects } = data;
  const highlightedProjects = projects
    .filter((p) => p.published && p.status !== "Planned / Conceptual")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 6);

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="no-print mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <ResumeActions pdfUrl={profile.resumePdfUrl} />
        </div>

        <div className="print-surface surface-card rounded-3xl p-7 sm:p-11">
          {/* Header */}
          <header className="border-b border-[var(--border-subtle)] pb-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Curriculum Vitae
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              {profile.fullName}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
              {profile.title}
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {profile.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                {profile.location}
              </span>
              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
                >
                  <GithubIcon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  github.com/{profile.githubUsername}
                </a>
              ) : null}
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              Professional Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {about.bio}
            </p>
          </section>

          {/* Experience */}
          <section className="mt-8">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              Professional Experience
            </h2>
            <div className="mt-4 space-y-5">
              {experience.map((exp) => (
                <div key={exp.id} className="border-l-2 border-[var(--border-strong)] pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {exp.position} — <span className="text-[var(--accent-primary)]">{exp.organization}</span>
                    </h3>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {exp.responsibilities.map((r) => (
                      <li key={r}>• {r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="mt-8">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              Selected Projects
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {highlightedProjects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5"
                >
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {p.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {p.shortDescription}
                  </p>
                  <p className="mt-2 font-mono-tech text-[10px] text-[var(--text-muted)]">
                    {p.technologies.slice(0, 5).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Technical Toolkit */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <section>
              <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Education
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="mt-3">
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{edu.institution}</p>
                </div>
              ))}

              <h2 className="mt-6 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Target Opportunities
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {profile.targetRoles.join(" · ")}
              </p>
            </section>

            <section>
              <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Technical Toolkit
              </h2>
              <div className="mt-3 space-y-2.5 text-xs">
                {skills.map((group) => (
                  <div key={group.id}>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {group.category}:{" "}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {group.items.map((i) => i.name).join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
