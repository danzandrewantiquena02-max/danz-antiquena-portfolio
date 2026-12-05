"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Command,
  Compass,
  Cpu,
  Download,
  MapPin,
  Terminal,
} from "lucide-react";
import { ProfileData } from "@/types/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { CopyEmailButton, MagneticWrap } from "@/components/ui/motion-primitives";
import { smoothScrollToId } from "@/lib/smooth-scroll";

function LivePhtClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime("UTC+8");
      }
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;
  return (
    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
      <Clock className="h-3 w-3 text-[var(--accent-teal)]" />
      {time} PHT (UTC+8)
    </span>
  );
}

export function HeroSection({
  profile,
  openSourceCount,
  lguCount,
}: {
  profile: ProfileData;
  openSourceCount: number;
  lguCount: number;
}) {
  const prefersReduced = useReducedMotion();
  const coordRef = useRef<HTMLSpanElement>(null);

  // Subtle ±4° 3D tilt for the engineering portrait dossier
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRy, { stiffness: 180, damping: 24 });

  const handleDossierMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (!prefersReduced) {
      rawRy.set((px - 0.5) * 7);
      rawRx.set((0.5 - py) * 7);
    }

    // Live cursor-reactive coordinates anchored around Bago City (10.5380°N, 122.8380°E)
    if (coordRef.current) {
      const lat = (10.538 + (0.5 - py) * 0.04).toFixed(4);
      const lng = (122.838 + (px - 0.5) * 0.04).toFixed(4);
      coordRef.current.textContent = `${lat}°N · ${lng}°E`;
    }
  };

  const handleDossierLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    if (coordRef.current) {
      coordRef.current.textContent = "10.5380°N · 122.8380°E";
    }
  };

  const jumpToSkillLens = (lens: string) => {
    smoothScrollToId("skills");
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("danz:skill-lens", { detail: lens }));
    }, 180);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Masked Architectural Grid + Single Horizon Spotlight Beam */}
      <div
        aria-hidden="true"
        className="bg-tech-grid-masked pointer-events-none absolute inset-0 opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-[480px] w-[920px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 25%, rgba(96,165,250,0.42) 0%, rgba(45,212,191,0.16) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5">
                <span className="relative flex h-2 w-2">
                  {profile.availabilityOpen ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2DD4BF] opacity-75" />
                  ) : null}
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      profile.availabilityOpen ? "bg-[#2DD4BF]" : "bg-amber-400"
                    }`}
                  />
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  {profile.availabilityLabel}
                </span>
              </span>
              <LivePhtClock />
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]"
            >
              {profile.fullName}
            </motion.p>

            {/* Masked Line-Reveal Headline */}
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.35rem] lg:leading-[1.02]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.19, 1, 0.22, 1] }}
                >
                  {profile.headlinePrimary}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="text-gradient-accent block"
                  initial={prefersReduced ? false : { y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.65, delay: 0.16, ease: [0.19, 1, 0.22, 1] }}
                >
                  {profile.headlineAccent}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 font-mono-tech text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
            >
              {profile.title}
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {profile.supportingStatement}
            </motion.p>

            {/* Primary Magnetic CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrap>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollToId("projects");
                  }}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_12px_34px_-12px_rgba(96,165,250,0.65)] transition-all hover:brightness-110"
                >
                  View My Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={profile.resumePdfUrl || "/resume"}
                  download={profile.resumePdfUrl ? true : undefined}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <Download className="h-4 w-4 text-[var(--accent-primary)]" />
                  Download Résumé
                </a>
              </MagneticWrap>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("danz:open-cmd"))}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Command className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                <span>Ctrl+K</span>
              </button>
            </motion.div>

            {/* Direct Channels + One-Click Copy Email */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]"
            >
              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              ) : null}
              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              ) : null}
              <CopyEmailButton email={profile.email} variant="inline" />
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                {profile.location}
              </span>
            </motion.div>
          </div>

          {/* Right Interactive 3D GIS Telemetry Portrait Dossier */}
          <div className="relative lg:col-span-5" style={{ perspective: "1000px" }}>
            <motion.div
              onMouseMove={handleDossierMove}
              onMouseLeave={handleDossierLeave}
              style={prefersReduced ? undefined : { rotateX, rotateY }}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.19, 1, 0.22, 1] }}
              className="surface-card relative overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              {/* Top Telemetry Bar */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-teal)]" />
                  BS Computer Engineering
                </span>
                <span
                  ref={coordRef}
                  className="font-mono-tech text-[10px] text-[var(--text-muted)]"
                >
                  10.5380°N · 122.8380°E
                </span>
              </div>

              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                {profile.portraitUrl ? (
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={profile.portraitUrl}
                      alt={`${profile.fullName} portrait`}
                      className="aspect-[4/4.2] w-full object-cover object-top"
                    />
                    {/* Crisp bottom engineering HUD vignette */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06080d]/90 via-[#06080d]/45 to-transparent"
                    />
                    <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2">
                      <div className="rounded-xl border border-white/10 bg-[#0b0e16]/85 px-3 py-2 backdrop-blur-md">
                        <p className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-slate-400">
                          Public GitHub
                        </p>
                        <p className="font-display text-sm font-semibold text-white">
                          {openSourceCount} Open-Source
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-[#0b0e16]/85 px-3 py-2 backdrop-blur-md">
                        <p className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-slate-400">
                          LGU Systems
                        </p>
                        <p className="font-display text-sm font-semibold text-white">
                          {lguCount} Deployed
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex aspect-[4/4.2] w-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-[#60A5FA]/20 via-[#8B5CF6]/15 to-[#2DD4BF]/20">
                      <span className="font-display text-4xl font-bold text-[var(--text-primary)]">
                        {profile.monogram || "DA"}
                      </span>
                    </div>
                    <p className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {profile.fullName}
                    </p>
                  </div>
                )}
              </div>

              {/* Interactive Discipline Pills (Jump to Skills Proof Matrix Lens) */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <motion.button
                  type="button"
                  onClick={() => jumpToSkillLens("Full-Stack Web")}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-left transition-colors hover:border-[var(--accent-primary)]/50"
                >
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span className="truncate font-mono-tech text-[10px] text-[var(--text-secondary)]">
                    Full-Stack
                  </span>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => jumpToSkillLens("GIS & LGU")}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-left transition-colors hover:border-[var(--accent-teal)]/50"
                >
                  <Compass className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]" />
                  <span className="truncate font-mono-tech text-[10px] text-[var(--text-secondary)]">
                    GIS &amp; GPS
                  </span>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => jumpToSkillLens("Desktop & Electron")}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-left transition-colors hover:border-[var(--accent-secondary)]/50"
                >
                  <Cpu className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
                  <span className="truncate font-mono-tech text-[10px] text-[var(--text-secondary)]">
                    Desktop Apps
                  </span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
