import React from "react";
import { Compass, GraduationCap, Globe2, Layers, Quote } from "lucide-react";
import { AboutData, EducationItem, ProfileData } from "@/types/portfolio";
import { BentoCard, Reveal, SectionHeader } from "@/components/ui/motion-primitives";

export function AboutSection({
  about,
  profile,
  education,
}: {
  about: AboutData;
  profile: ProfileData;
  education: EducationItem[];
}) {
  const primaryEdu = education[0];

  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Engineering roots."
          accent="Real-world execution."
          description={about.narrative}
        />

        <div className="grid gap-5 md:grid-cols-12">
          {/* Editorial Pull-Quote Philosophy Banner */}
          <Reveal className="md:col-span-12">
            <div className="surface-card relative overflow-hidden rounded-3xl p-7 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-teal)]"
              />
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-teal)]">
                    <Quote className="h-3.5 w-3.5" />
                    Engineering Philosophy
                  </div>
                  <blockquote className="mt-3 font-display text-xl font-medium leading-snug text-[var(--text-primary)] sm:text-2xl">
                    &ldquo;{about.philosophy}&rdquo;
                  </blockquote>
                </div>
                <div className="lg:col-span-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-6">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Core Principles
                  </p>
                  <ul className="mt-2.5 space-y-1.5 font-mono-tech text-xs text-[var(--text-secondary)]">
                    {about.values.map((val, i) => (
                      <li key={val} className="flex items-center gap-2">
                        <span className="text-[var(--accent-primary)]">0{i + 1}</span>
                        <span className="text-[var(--text-primary)]">{val}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Biography + Current Focus */}
          <Reveal delay={0.06} className="md:col-span-7">
            <BentoCard className="flex h-full flex-col justify-between">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  Biography
                </p>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  {about.bio}
                </p>
              </div>

              <div className="mt-6 grid gap-3 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                    <Compass className="h-3.5 w-3.5" />
                    Current Focus
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {about.currentFocus}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                    <Layers className="h-3.5 w-3.5" />
                    Domain Specialties
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[var(--text-secondary)]">
                    {about.careerInterests.slice(0, 4).map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </BentoCard>
          </Reveal>

          {/* Right Column: Dot-Matrix Bago City Location Card + Education */}
          <div className="flex flex-col gap-5 md:col-span-5">
            <Reveal delay={0.1}>
              <BentoCard>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                    <Globe2 className="h-4 w-4" />
                    Base &amp; Remote Overlap
                  </span>
                  <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    UTC+8 · PHT
                  </span>
                </div>

                {/* Minimalist SVG Coordinate Beacon */}
                <div className="relative mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                  <svg
                    viewBox="0 0 280 86"
                    className="h-20 w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <pattern id="about-dots" width="12" height="12" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="currentColor" className="text-slate-500/30" />
                      </pattern>
                    </defs>
                    <rect width="280" height="86" fill="url(#about-dots)" />
                    <path
                      d="M 20 65 Q 95 22, 165 44 T 262 28"
                      fill="none"
                      stroke="rgba(96,165,250,0.35)"
                      strokeWidth="1.2"
                      strokeDasharray="3 4"
                    />
                    <circle cx="165" cy="44" r="14" fill="rgba(45,212,191,0.12)" />
                    <circle cx="165" cy="44" r="7" fill="rgba(45,212,191,0.22)" />
                    <circle cx="165" cy="44" r="3" fill="#2dd4bf" />
                  </svg>
                  <div className="mt-1 flex items-center justify-between font-mono-tech text-[10px]">
                    <span className="text-[var(--text-primary)]">{profile.location}</span>
                    <span className="text-[var(--accent-teal)]">10.53°N · 122.83°E</span>
                  </div>
                </div>

                <dl className="mt-4 space-y-2 text-xs">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[var(--text-muted)]">Languages</dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      {profile.languages.join(" · ")}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[var(--text-muted)]">Availability</dt>
                    <dd className="font-medium text-[var(--accent-teal)]">
                      Remote · Full-Time · Freelance
                    </dd>
                  </div>
                </dl>
              </BentoCard>
            </Reveal>

            {primaryEdu ? (
              <Reveal delay={0.14}>
                <BentoCard>
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                    <GraduationCap className="h-4 w-4" />
                    Academic Foundation
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {primaryEdu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {primaryEdu.institution}
                  </p>
                </BentoCard>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
