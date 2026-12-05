"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  ExternalLink,
  Layers,
  Lock,
  Search,
  Sparkles,
} from "lucide-react";
import { Project } from "@/types/portfolio";
import { SectionHeader } from "@/components/ui/motion-primitives";
import { GithubIcon } from "@/components/ui/brand-icons";
import { cn, getStatusBadgeStyle } from "@/lib/utils";

/**
 * Domain-tailored windowed UI/architecture schematics (zero duplicated text).
 */
function ProjectVisualPreview({ project }: { project: Project }) {
  if (project.coverImageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.coverImageUrl}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  const isGis = project.category === "GIS & Government";
  const isQuota = project.slug.includes("quota");
  const isPixel = project.slug.includes("pixel");
  const isAudio = project.slug.includes("aethertone");

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5"
      style={{
        background: `linear-gradient(145deg, ${project.accentColor}1c 0%, #090d16 52%, #06080d 100%)`,
      }}
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />

      {/* Minimal Window Chrome */}
      <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/10 bg-[#0b101b]/90 px-3 py-1.5 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-mono-tech text-[10px] text-slate-400">
            {project.slug}
          </span>
        </div>
        <span className="font-mono-tech text-[10px] text-slate-400">{project.year}</span>
      </div>

      {/* Domain-Authentic Schematic Graphic */}
      <div className="relative z-10 my-auto flex items-center justify-center py-4">
        {isGis ? (
          <svg viewBox="0 0 360 130" className="h-28 w-full max-w-[360px]" aria-hidden="true">
            <rect
              x="6"
              y="6"
              width="348"
              height="118"
              rx="10"
              fill="rgba(11,16,27,0.75)"
              stroke="rgba(96,165,250,0.22)"
            />
            <path
              d="M 28 96 Q 115 35, 195 66 T 330 42"
              fill="none"
              stroke="rgba(96,165,250,0.45)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="112" cy="64" r="14" fill="rgba(45,212,191,0.14)" />
            <circle cx="112" cy="64" r="4" fill="#2dd4bf" />
            <circle cx="204" cy="68" r="18" fill="rgba(96,165,250,0.18)" />
            <circle cx="204" cy="68" r="5" fill="#60a5fa" />
            <circle cx="288" cy="48" r="12" fill="rgba(139,92,246,0.18)" />
            <circle cx="288" cy="48" r="4" fill="#a78bfa" />
            <text x="20" y="25" fill="#94a3b8" fontSize="9" fontFamily="monospace">
              GPS GEOTAG · 10.5380°N 122.8380°E
            </text>
            <text x="20" y="114" fill="#2dd4bf" fontSize="9" fontFamily="monospace">
              ● VERIFIED SITE RECORDS
            </text>
          </svg>
        ) : isQuota ? (
          <div className="flex w-full max-w-[340px] items-center gap-4 rounded-xl border border-white/10 bg-[#0b101b]/85 p-3.5">
            {project.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.logoUrl}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl border border-white/10 bg-slate-900/90 p-1.5 object-contain"
              />
            ) : null}
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center justify-between font-mono-tech text-[9px] text-slate-300">
                <span>SQLite3 ⇄ Firestore</span>
                <span className="text-[#2DD4BF]">SYNCED</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#60A5FA] to-[#8B5CF6]" />
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#60A5FA]" />
              </div>
              <p className="font-mono-tech text-[9px] text-slate-400">
                Tray Daemon · Auto-Reset Timers
              </p>
            </div>
          </div>
        ) : isPixel ? (
          <div className="flex w-full max-w-[340px] items-center gap-4 rounded-xl border border-white/10 bg-[#0b101b]/85 p-3.5">
            {project.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.logoUrl}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl border border-white/10 bg-slate-900/90 p-1.5 object-contain"
              />
            ) : null}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between font-mono-tech text-[9px] text-slate-300">
                <span>1x RAW</span>
                <span className="text-[#2DD4BF]">4x REAL-ESRGAN</span>
              </div>
              <div className="mt-2 grid grid-cols-2 overflow-hidden rounded-lg border border-white/10">
                <div className="bg-slate-800/80 p-2 text-center font-mono-tech text-[9px] text-slate-400">
                  LOW-RES
                </div>
                <div className="bg-gradient-to-br from-[#2DD4BF]/25 to-[#60A5FA]/25 p-2 text-center font-mono-tech text-[9px] font-semibold text-white">
                  VULKAN 4X
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex w-full max-w-[320px] items-center gap-3.5 rounded-xl border border-white/10 bg-[#0b101b]/85 p-3.5">
            {project.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.logoUrl}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl border border-white/10 bg-slate-900/90 p-1.5 object-contain"
              />
            ) : null}
            <div className="min-w-0 flex-1">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#2DD4BF]">
                {isAudio ? "Web Audio DSP Engine" : project.category}
              </p>
              <p className="mt-1 font-mono-tech text-[10px] text-slate-400">
                {project.technologies.slice(0, 3).join(" · ")}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom hover prompt */}
      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
        <span>{project.category}</span>
        <span className="inline-flex items-center gap-1 text-slate-200 transition-transform duration-300 group-hover:translate-x-0.5">
          Inspect Case Study
          <ArrowUpRight className="h-3 w-3 text-[var(--accent-primary)]" />
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const published = useMemo(
    () =>
      projects
        .filter((p) => p.published)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [projects]
  );

  const shippedProjects = useMemo(
    () => published.filter((p) => p.status !== "Planned / Conceptual"),
    [published]
  );

  const blueprintProjects = useMemo(
    () => published.filter((p) => p.status === "Planned / Conceptual"),
    [published]
  );

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    shippedProjects.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [shippedProjects]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);

  const filteredShipped = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shippedProjects.filter((p) => {
      const catMatch = selectedCategory === "All" || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.status.toLowerCase().includes(q)
      );
    });
  }, [shippedProjects, selectedCategory, query]);

  const featuredProjects = filteredShipped.filter((p) => p.featured);
  const supportingProjects = filteredShipped.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="03"
            eyebrow="Selected Work"
            title="Shipped systems &"
            accent="open-source releases."
            description="Production LGU GIS platforms and published GitHub desktop/web builds—each backed by an engineering case study."
          />

          {/* Search input */}
          <div className="mb-12 w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                id="project-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name or stack..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs with Sliding Active Pill */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors",
                  active
                    ? "font-semibold text-slate-950"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="active-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[var(--accent-primary)]"
                  />
                ) : null}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Large-Format Product Cards */}
        {featuredProjects.length > 0 ? (
          <div className="mb-12 grid gap-6 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {featuredProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className={cn(
                    "surface-card group flex flex-col overflow-hidden rounded-3xl transition-colors duration-300 hover:border-[var(--border-strong)]",
                    idx === 0 && featuredProjects.length % 2 === 1
                      ? "lg:col-span-2 lg:grid lg:grid-cols-12"
                      : "lg:col-span-1"
                  )}
                >
                  <div
                    className={cn(
                      "relative overflow-hidden border-b border-[var(--border-subtle)]",
                      idx === 0 && featuredProjects.length % 2 === 1
                        ? "min-h-[250px] lg:col-span-6 lg:border-r lg:border-b-0"
                        : "h-56"
                    )}
                  >
                    <ProjectVisualPreview project={project} />
                  </div>

                  <div
                    className={cn(
                      "flex flex-1 flex-col justify-between p-6 sm:p-7",
                      idx === 0 && featuredProjects.length % 2 === 1 ? "lg:col-span-6" : ""
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                          <Sparkles className="h-3 w-3" />
                          Featured
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-medium",
                            getStatusBadgeStyle(project.status)
                          )}
                        >
                          {project.status}
                        </span>
                        {project.confidential ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)]">
                            <Lock className="h-2.5 w-2.5" />
                            Confidential LGU
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.shortDescription}
                      </p>

                      <p className="mt-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
                        Role: <span className="text-[var(--text-secondary)]">{project.role}</span>
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:brightness-110"
                      >
                        View Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : null}

                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ) : null}

        {/* Supporting Shipped Projects — Rauno/Linear Editorial Index */}
        {supportingProjects.length > 0 ? (
          <div className="mb-12">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Additional Shipped Systems &amp; Open-Source Builds
              </p>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                {supportingProjects.length} projects
              </span>
            </div>

            <div
              onMouseLeave={() => setHoveredRowId(null)}
              className="surface-card divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl"
            >
              {supportingProjects.map((project) => {
                const isHovered = hoveredRowId === project.id;
                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setHoveredRowId(project.id)}
                    className="relative"
                  >
                    {isHovered ? (
                      <motion.div
                        layoutId="project-row-hover"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        className="pointer-events-none absolute inset-0 bg-[var(--bg-surface-elevated)]/70"
                      />
                    ) : null}

                    <div className="relative z-10 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-6">
                      <div className="flex min-w-0 items-center gap-4">
                        {project.logoUrl ? (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={project.logoUrl}
                              alt=""
                              className="h-full w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                            <Compass className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="font-display text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                            >
                              {project.title}
                            </Link>
                            <span
                              className={cn(
                                "rounded-full border px-2 py-0.5 font-mono-tech text-[10px]",
                                getStatusBadgeStyle(project.status)
                              )}
                            >
                              {project.status}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-1 text-xs text-[var(--text-secondary)]">
                            {project.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:gap-3">
                        <div className="hidden items-center gap-1.5 md:flex">
                          {project.technologies.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          >
                            <GithubIcon className="h-3 w-3" />
                            Code
                          </a>
                        ) : null}

                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                        >
                          Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {filteredShipped.length === 0 ? (
          <div className="surface-card mb-12 rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
              No matching shipped projects found
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Try clearing your search filter or selecting another category.
            </p>
          </div>
        ) : null}

        {/* Separate Ready-to-Build Client Blueprints Strip (Planned / Conceptual) */}
        {blueprintProjects.length > 0 && selectedCategory === "All" && !query.trim() ? (
          <div className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/50 p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-amber-300">
                  <Layers className="h-3.5 w-3.5" />
                  Ready-to-Build Client Blueprints
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Planned business software architectures available for freelance commissioning—clearly separated from deployed work above.
                </p>
              </div>
              <Link
                href="/#contact"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                Commission a Build
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {blueprintProjects.map((bp) => (
                <Link
                  key={bp.id}
                  href={`/projects/${bp.slug}`}
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-amber-400/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono-tech text-[10px] text-amber-300">
                      {bp.status}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-[var(--text-primary)]">
                    {bp.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {bp.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
