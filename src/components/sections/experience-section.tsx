import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  Project,
} from "@/types/portfolio";
import { BentoCard, Reveal, SectionHeader } from "@/components/ui/motion-primitives";

export function ExperienceSection({
  experience,
  education,
  certifications,
  achievements,
  projects,
  showCertifications,
  showAchievements,
}: {
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  projects: Project[];
  showCertifications: boolean;
  showAchievements: boolean;
}) {
  const verifiedAchievements = achievements.filter((a) => a.verified);
  const hasCertCard = showCertifications && certifications.length > 0;

  const resolveProjectSlug = (title: string): string | null => {
    const lower = title.toLowerCase();
    const match = projects.find(
      (p) =>
        p.published &&
        (p.title.toLowerCase() === lower ||
          p.title.toLowerCase().includes(lower.split(" ")[0]))
    );
    return match ? match.slug : null;
  };

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05"
          eyebrow="Experience & Credentials"
          title="Software engineering meets"
          accent="field & operations."
          description="Hands-on roles spanning local government full-stack development, municipal database administration, technical support, and telecommunications software calibration."
        />

        {/* Vertical Timeline */}
        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-4 before:w-px before:bg-[var(--border-strong)] sm:before:left-6">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <div className="relative pl-12 sm:pl-16">
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-[11px] flex h-3 w-3 items-center justify-center rounded-full ring-4 ring-[var(--bg-primary)] sm:left-[19px] ${
                    item.current ? "bg-[#2DD4BF]" : "bg-[var(--accent-primary)]"
                  }`}
                />

                <BentoCard>
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                          {item.position}
                        </h3>
                        {item.current ? (
                          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-emerald-300">
                            Current Role
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)]">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.organization}
                        <span className="text-[var(--text-muted)]">· {item.location}</span>
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  {item.responsibilities.length > 0 ? (
                    <ul className="mt-4 space-y-2">
                      {item.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {/* Highlighted Key Contributions */}
                  {item.contributions.length > 0 ? (
                    <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                      <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                        <Sparkles className="h-3 w-3" />
                        Key Impact
                      </p>
                      <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--text-primary)]">
                        {item.contributions.map((c) => (
                          <li key={c}>• {c}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {/* Clickable Related Systems */}
                  {item.relatedProjects.length > 0 ? (
                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        Related Systems (Click to Inspect)
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {item.relatedProjects.map((proj) => {
                          const slug = resolveProjectSlug(proj);
                          if (slug) {
                            return (
                              <Link
                                key={proj}
                                href={`/projects/${slug}`}
                                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                              >
                                {proj}
                                <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            );
                          }
                          return (
                            <span
                              key={proj}
                              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                            >
                              {proj}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

                  {item.technologies.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[var(--bg-surface-elevated)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </BentoCard>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Education + Engineering Edge / Certifications (Balanced 2-col) */}
        {education.length > 0 ? (
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {education.map((edu) => (
              <Reveal key={edu.id}>
                <BentoCard className="h-full">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                    <GraduationCap className="h-4 w-4" />
                    Education
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {edu.institution}
                    {edu.location ? ` · ${edu.location}` : ""}
                  </p>
                  {edu.highlights.length > 0 ? (
                    <ul className="mt-4 space-y-2">
                      {edu.highlights.map((h) => (
                        <li key={h} className="text-sm text-[var(--text-secondary)]">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </BentoCard>
              </Reveal>
            ))}

            {hasCertCard ? (
              <Reveal delay={0.08}>
                <BentoCard className="h-full">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                    <Award className="h-4 w-4" />
                    Certifications &amp; Training
                  </div>
                  <ul className="mt-4 space-y-3">
                    {certifications.map((cert) => (
                      <li
                        key={cert.id}
                        className="border-b border-[var(--border-subtle)] pb-3 last:border-b-0 last:pb-0"
                      >
                        <p className="font-medium text-[var(--text-primary)]">{cert.title}</p>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {cert.issuer} · {cert.date}
                        </p>
                      </li>
                    ))}
                  </ul>
                </BentoCard>
              </Reveal>
            ) : (
              <Reveal delay={0.08}>
                <BentoCard className="h-full">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                    <Cpu className="h-4 w-4" />
                    Engineering Edge
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                    Hardware Discipline → Production Software
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Combining a Computer Engineering foundation, telecom software calibration, and active LGU planning development means I build software that holds up in messy real-world operations—not just controlled demos.
                  </p>
                </BentoCard>
              </Reveal>
            )}
          </div>
        ) : null}

        {/* Conditional Verified Achievements */}
        {showAchievements && verifiedAchievements.length > 0 ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {verifiedAchievements.map((ach) => (
              <Reveal key={ach.id}>
                <BentoCard>
                  <Trophy className="h-4 w-4 text-[var(--accent-primary)]" />
                  <p className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)]">
                    {ach.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {ach.label}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {ach.description}
                  </p>
                </BentoCard>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
