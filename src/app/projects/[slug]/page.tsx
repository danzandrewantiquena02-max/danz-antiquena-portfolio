import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Layers,
  Lock,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { getPortfolioData } from "@/lib/store";
import { CaseStudyGallery } from "@/components/case-study-gallery";
import { getStatusBadgeStyle } from "@/lib/utils";
import { CopyEmailButton } from "@/components/ui/motion-primitives";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPortfolioData();
  const project = data.projects.find((p) => p.slug === slug && p.published);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.shortDescription,
      images: project.coverImageUrl ? [{ url: project.coverImageUrl }] : undefined,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPortfolioData();
  const project = data.projects.find((p) => p.slug === slug && p.published);

  if (!project) {
    notFound();
  }

  const related = data.projects
    .filter((p) => p.published && p.id !== project.id)
    .sort((a, b) => (a.category === project.category ? -1 : 1) - (b.category === project.category ? -1 : 1))
    .slice(0, 3);

  return (
    <article className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Projects
        </Link>

        {/* Cinematic Cover Header */}
        <header
          className="surface-card relative mt-6 overflow-hidden rounded-3xl p-7 sm:p-10"
          style={{
            background: `linear-gradient(135deg, ${project.accentColor}1c 0%, var(--bg-surface) 55%, var(--bg-secondary) 100%)`,
          }}
        >
          <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-[11px] text-[var(--accent-primary)]">
                {project.category}
              </span>
              <span
                className={`rounded-full border px-3 py-1 font-mono-tech text-[11px] ${getStatusBadgeStyle(
                  project.status
                )}`}
              >
                {project.status}
              </span>
              {project.confidential ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                  <Lock className="h-3 w-3" />
                  Confidential LGU System
                </span>
              ) : null}
            </div>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
              {project.logoUrl ? (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-slate-900/90 p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.logoUrl}
                    alt={`${project.title} icon`}
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : null}
              <div>
                <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  {project.title}
                </h1>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                  {project.tagline}
                </p>
              </div>
            </div>

            {/* Metadata strip */}
            <dl className="mt-8 grid gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  My Role
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Organization / Context
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {project.clientOrContext}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Timeline
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {project.year}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:brightness-110"
                >
                  <GithubIcon className="h-4 w-4" />
                  View Source Code on GitHub
                </a>
              ) : null}
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Live Demo
                </a>
              ) : null}
            </div>
          </div>
        </header>

        {/* Overview + Problem / Solution */}
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <section className="surface-card rounded-2xl p-6 md:col-span-12">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Project Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.caseStudy.overview}
            </p>
          </section>

          <section className="surface-card rounded-2xl p-6 md:col-span-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-amber-400">
              01 · Problem Statement
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.caseStudy.problemStatement}
            </p>
          </section>

          <section className="surface-card rounded-2xl p-6 md:col-span-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              02 · Solution Implemented
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.caseStudy.solution}
            </p>
          </section>
        </div>

        {/* Responsibilities & Core Features */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              <Wrench className="h-4 w-4" />
              My Responsibilities
            </div>
            <ul className="mt-4 space-y-2.5">
              {project.caseStudy.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
              <Layers className="h-4 w-4" />
              Core Features
            </div>
            <ul className="mt-4 space-y-2.5">
              {project.caseStudy.coreFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Development Process */}
        {project.caseStudy.developmentProcess.length > 0 ? (
          <section className="surface-card mt-6 rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Development Process
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.caseStudy.developmentProcess.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
                >
                  <p className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
                    {step.phase}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* System Architecture & Tech Stack */}
        <section className="surface-card mt-6 rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
            <Cpu className="h-4 w-4" />
            Architecture &amp; Technology Stack
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.caseStudy.architectureNotes}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Screenshots Gallery */}
        {project.screenshots.length > 0 ? (
          <section className="mt-8">
            <h2 className="mb-4 font-display text-xl font-semibold text-[var(--text-primary)]">
              Interface &amp; Screenshots
            </h2>
            <CaseStudyGallery screenshots={project.screenshots} />
          </section>
        ) : null}

        {/* Challenges & Outcomes */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {project.caseStudy.challenges.length > 0 ? (
            <section className="surface-card rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Challenges &amp; Engineering Resolutions
              </h2>
              <div className="mt-4 space-y-4">
                {project.caseStudy.challenges.map((c) => (
                  <div
                    key={c.challenge}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
                  >
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      Challenge: {c.challenge}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Resolution: {c.resolution}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              <ShieldCheck className="h-4 w-4" />
              Verified Outcomes
            </div>
            <ul className="mt-4 space-y-2.5">
              {project.caseStudy.outcomes.map((out) => (
                <li key={out} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Recruiter / Client Conversion CTA */}
        <section className="surface-card mt-12 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                Interested in Similar Engineering Work?
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                Let&apos;s discuss your team or next project.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <CopyEmailButton email={data.profile.email} />
              <a
                href={data.profile.resumePdfUrl || "/resume"}
                download={data.profile.resumePdfUrl ? true : undefined}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <Download className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Download CV
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-slate-950 hover:brightness-110"
              >
                Get in Touch
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        {related.length > 0 ? (
          <section className="mt-14 border-t border-[var(--border-subtle)] pt-10">
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              Related Projects
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/projects/${rel.slug}`}
                  className="surface-card group rounded-2xl p-5 transition-all hover:border-[var(--border-strong)]"
                >
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                    {rel.category}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[var(--text-secondary)]">
                    {rel.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)]">
                    Read Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
