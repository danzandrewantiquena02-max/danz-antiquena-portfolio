import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Database,
  Download,
  FileText,
  Globe,
  Map,
  Monitor,
  Workflow,
} from "lucide-react";
import { ProfileData, ServiceCapability } from "@/types/portfolio";
import {
  BentoCard,
  CopyEmailButton,
  Reveal,
  SectionHeader,
} from "@/components/ui/motion-primitives";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Map,
  Building2,
  Monitor,
  Workflow,
  Database,
};

const PROOF_LINKS: Record<string, { label: string; href: string }> = {
  "srv-web": { label: "See Quota Tracker", href: "/projects/antigravity-agent-quota-tracker" },
  "srv-gis": { label: "See GIS Monitoring", href: "/projects/government-project-monitoring-system" },
  "srv-gov": { label: "See Locational Clearance", href: "/projects/locational-clearance-information-system" },
  "srv-desktop": { label: "See Pixel Enhancer", href: "/projects/pixel-quality-enhancer" },
  "srv-automation": { label: "See Blueprints", href: "/projects/qr-attendance-payroll-helper" },
  "srv-db": { label: "See Zoning System", href: "/projects/zoning-certification-information-system" },
};

export function ServicesSection({
  services,
  profile,
}: {
  services: ServiceCapability[];
  profile: ProfileData;
}) {
  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="06"
          eyebrow="What I Can Build"
          title="Practical software for"
          accent="organizations & teams."
          description="Available for full-time engineering teams, remote contracts, and focused freelance projects that need dependable delivery."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((srv, idx) => {
            const Icon = SERVICE_ICONS[srv.icon] || Globe;
            const proof = PROOF_LINKS[srv.id];
            return (
              <Reveal key={srv.id} delay={idx * 0.04}>
                <BentoCard className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      {proof ? (
                        <Link
                          href={proof.href}
                          className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--accent-teal)] hover:underline"
                        >
                          {proof.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      ) : null}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {srv.summary}
                    </p>
                    <p className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-teal)]">
                        Value:{" "}
                      </span>
                      {srv.practicalValue}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                    {srv.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text-secondary)]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </BentoCard>
              </Reveal>
            );
          })}
        </div>

        {/* Recruiter-Friendly Résumé & Opportunities Banner */}
        <Reveal delay={0.1} className="mt-12">
          <div className="surface-card relative overflow-hidden rounded-3xl p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(96,165,250,0.45), rgba(45,212,191,0.2), transparent 70%)",
              }}
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent-teal)]">
                  Résumé &amp; Target Opportunities
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  Hiring a practical full-stack &amp; GIS software engineer?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Explore my print-ready interactive résumé or download the designed PDF directly. Open to international remote roles (UTC+8), full-time teams, and freelance builds.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <CopyEmailButton email={profile.email} />
                <Link
                  href="/resume"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <FileText className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  Preview Résumé
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={profile.resumePdfUrl || "/resume"}
                  download={profile.resumePdfUrl ? true : undefined}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
