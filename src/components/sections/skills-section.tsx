"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Layout,
  Lock,
  MapPin,
  Server,
  Wrench,
  X,
} from "lucide-react";
import { Project, SkillGroup, SkillItem } from "@/types/portfolio";
import { BentoCard, Reveal, SectionHeader } from "@/components/ui/motion-primitives";
import { GithubIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Layout,
  Server,
  Database,
  MapPin,
  Cpu,
  Wrench,
};

type DisciplineLens = "All Stack" | "Full-Stack Web" | "GIS & LGU" | "Desktop & Electron";

const LENS_GROUPS: Record<DisciplineLens, string[]> = {
  "All Stack": [],
  "Full-Stack Web": ["skill-languages", "skill-frontend", "skill-backend", "skill-databases"],
  "GIS & LGU": ["skill-gis", "skill-databases", "skill-backend", "skill-languages"],
  "Desktop & Electron": ["skill-desktop-tools", "skill-languages", "skill-frontend", "skill-databases"],
};

function findMatchingProjects(skill: SkillItem, projects: Project[]): Project[] {
  const token = skill.name.toLowerCase().split(/[\s/(]/)[0];
  const relatedHints = (skill.relatedProjects || []).map((r) => r.toLowerCase());

  return projects.filter((p) => {
    const techMatch = p.technologies.some(
      (t) =>
        t.toLowerCase().includes(token) ||
        skill.name.toLowerCase().includes(t.toLowerCase().split(" ")[0])
    );
    const titleMatch = relatedHints.some((hint) => {
      const firstWord = hint.split(" ")[0];
      return (
        p.title.toLowerCase().includes(firstWord) ||
        (hint.includes("lgu") && p.status === "Deployed (LGU)")
      );
    });
    return techMatch || titleMatch;
  });
}

export function SkillsSection({
  skills,
  projects,
}: {
  skills: SkillGroup[];
  projects: Project[];
}) {
  const [lens, setLens] = useState<DisciplineLens>("All Stack");
  const [selectedSkill, setSelectedSkill] = useState<{
    group: string;
    item: SkillItem;
  } | null>(null);

  useEffect(() => {
    const onSelectSkill = (e: Event) => {
      const skillName = (e as CustomEvent<string>).detail;
      if (!skillName) return;
      for (const group of skills) {
        const found = group.items.find(
          (i) => i.name.toLowerCase() === skillName.toLowerCase()
        );
        if (found) {
          setLens("All Stack");
          setSelectedSkill({ group: group.category, item: found });
          break;
        }
      }
    };

    const onSelectLens = (e: Event) => {
      const nextLens = (e as CustomEvent<string>).detail as DisciplineLens;
      if (nextLens && nextLens in LENS_GROUPS) {
        setLens(nextLens);
      }
    };

    window.addEventListener("danz:select-skill", onSelectSkill);
    window.addEventListener("danz:skill-lens", onSelectLens);
    return () => {
      window.removeEventListener("danz:select-skill", onSelectSkill);
      window.removeEventListener("danz:skill-lens", onSelectLens);
    };
  }, [skills]);

  const matchedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return findMatchingProjects(selectedSkill.item, projects);
  }, [selectedSkill, projects]);

  const lenses: DisciplineLens[] = [
    "All Stack",
    "Full-Stack Web",
    "GIS & LGU",
    "Desktop & Electron",
  ];

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="04"
            eyebrow="Technical Ecosystem"
            title="Verified skills."
            accent="Zero fake skill bars."
            description="Click any technology below to inspect the exact LGU systems and open-source GitHub repositories where I used it in production."
          />

          {/* Discipline Lens Switcher */}
          <div className="mb-12 flex flex-wrap gap-1.5">
            {lenses.map((l) => {
              const active = lens === l;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLens(l)}
                  className={cn(
                    "relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors",
                    active
                      ? "font-semibold text-slate-950"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="skill-lens-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[var(--accent-primary)]"
                    />
                  ) : null}
                  <span className="relative z-10">{l}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live "Verified In" Proof Inspector Banner */}
        <AnimatePresence>
          {selectedSkill ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="surface-card mb-8 rounded-2xl border-[var(--accent-primary)]/40 p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                    Skill Proof Inspector · {selectedSkill.group}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {selectedSkill.item.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {selectedSkill.item.context}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill proof inspector"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {matchedProjects.length > 0 ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {matchedProjects.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] text-[var(--accent-primary)]">
                            {p.status}
                          </span>
                          {p.confidential ? (
                            <Lock className="h-3 w-3 text-[var(--text-muted)]" />
                          ) : null}
                        </div>
                        <p className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                          {p.title}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <Link
                          href={`/projects/${p.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                        >
                          Case Study
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                        {p.githubUrl ? (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          >
                            <GithubIcon className="h-3 w-3" />
                            GitHub
                          </a>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 font-mono-tech text-xs text-[var(--text-muted)]">
                  Applied across daily engineering workflows and core systems.
                </p>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Interactive Skills Bento Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, idx) => {
            const Icon = ICON_MAP[group.icon] || Code2;
            const highlighted =
              lens === "All Stack" || LENS_GROUPS[lens].includes(group.id);
            return (
              <Reveal key={group.id} delay={idx * 0.04}>
                <BentoCard
                  className={cn(
                    "h-full transition-opacity duration-300",
                    !highlighted && "opacity-40 hover:opacity-100"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {group.category}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {group.description}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                    {group.items.map((item) => {
                      const matches = findMatchingProjects(item, projects).length;
                      const isSelected = selectedSkill?.item.name === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() =>
                            setSelectedSkill(
                              isSelected ? null : { group: group.category, item }
                            )
                          }
                          className={cn(
                            "w-full rounded-xl border p-2.5 text-left transition-all",
                            isSelected
                              ? "border-[var(--accent-primary)] bg-[var(--bg-surface-elevated)]"
                              : "border-transparent bg-[var(--bg-secondary)]/60 hover:border-[var(--border-strong)] hover:bg-[var(--bg-secondary)]"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[var(--text-primary)]">
                              {item.name}
                            </span>
                            {matches > 0 ? (
                              <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--accent-teal)]">
                                {matches} {matches === 1 ? "build" : "builds"}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {item.context}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </BentoCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
