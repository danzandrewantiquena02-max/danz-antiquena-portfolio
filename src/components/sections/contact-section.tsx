"use client";

import React from "react";
import { ArrowUpRight, Clock, Download, Mail, MapPin } from "lucide-react";
import { ProfileData } from "@/types/portfolio";
import {
  BentoCard,
  CopyEmailButton,
  MagneticWrap,
  Reveal,
  SectionHeader,
} from "@/components/ui/motion-primitives";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function ContactSection({ profile }: { profile: ProfileData }) {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let’s Build Something"
          accent="Meaningful."
          description="Whether you are recruiting for a software engineering role, looking for a GIS/web developer, or planning a custom business system, I would love to hear from you."
        />

        <Reveal>
          <BentoCard className="p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Narrative & Instant Actions */}
              <div className="lg:col-span-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent-teal)]">
                  Direct Channels
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  Open for conversations
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Reach out directly via email, copy my address in one click, or connect through GitHub. I typically respond quickly within Philippine Standard Time (UTC+8).
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticWrap>
                    <a
                      href={`mailto:${profile.email}?subject=Opportunity%20%2F%20Project%20Inquiry`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-xs font-semibold text-slate-950 shadow-[0_12px_30px_-12px_rgba(96,165,250,0.6)] transition-all hover:brightness-110"
                    >
                      <Mail className="h-4 w-4" />
                      Send Email Directly
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </MagneticWrap>

                  <CopyEmailButton email={profile.email} className="py-3" />

                  {profile.resumePdfUrl ? (
                    <a
                      href={profile.resumePdfUrl}
                      download
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <Download className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      Download CV
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Right Expanded Contact Channel Cards */}
              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
                {/* Full-Width Email Card (no truncation!) */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:col-span-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex min-w-0 items-center gap-3.5 hover:opacity-90"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        Email Address
                      </p>
                      <p className="break-all text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                        {profile.email}
                      </p>
                    </div>
                  </a>
                  <CopyEmailButton email={profile.email} />
                </div>

                {/* GitHub Card */}
                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                        <GithubIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          GitHub
                        </p>
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                          @{profile.githubUsername}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]" />
                  </a>
                ) : null}

                {/* LinkedIn Card (if configured) */}
                {profile.linkedinUrl ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                        <LinkedinIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          LinkedIn
                        </p>
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                          Connect on LinkedIn
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]" />
                  </a>
                ) : null}

                {/* Location & Timezone Card */}
                <div
                  className={`flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 ${
                    !profile.linkedinUrl ? "" : "sm:col-span-2"
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-teal)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      Location &amp; Timezone
                    </p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {profile.location}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--accent-teal)]">
                      <Clock className="h-3 w-3" />
                      PHT (UTC+8) · Remote Friendly
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Preferred Arrangements Strip */}
            <div className="mt-8 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Preferred Arrangements
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.workArrangements.map((arr) => (
                  <span
                    key={arr}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {arr}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  );
}
