"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Crosshair,
  Headphones,
  Lock,
  Play,
  Radio,
  Square,
  Volume2,
  Waves,
} from "lucide-react";
import { Project } from "@/types/portfolio";
import { SectionHeader } from "@/components/ui/motion-primitives";
import { GithubIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

type LabMode = "gis" | "dsp";
type WaveformType = "sine" | "triangle" | "sawtooth" | "square";

interface Waypoint {
  id: string;
  slug: string;
  code: string;
  label: string;
  x: number;
  y: number;
  lat: string;
  lng: string;
  workflow: string;
  color: string;
}

const WAYPOINTS: Waypoint[] = [
  {
    id: "wp-cms",
    slug: "government-project-monitoring-system",
    code: "CMS-01",
    label: "Project Monitoring",
    x: 245,
    y: 128,
    lat: "10.5384°N",
    lng: "122.8382°E",
    workflow: "GPS-geotagged field inspection photos, milestone verification & charting.",
    color: "#60A5FA",
  },
  {
    id: "wp-loc",
    slug: "locational-clearance-information-system",
    code: "LCIS-02",
    label: "Locational Clearance",
    x: 132,
    y: 185,
    lat: "10.5321°N",
    lng: "122.8295°E",
    workflow: "Parcel coordinate verification linked directly to digital clearance records.",
    color: "#2DD4BF",
  },
  {
    id: "wp-zon",
    slug: "zoning-certification-information-system",
    code: "ZCIS-03",
    label: "Zoning Certification",
    x: 348,
    y: 176,
    lat: "10.5349°N",
    lng: "122.8471°E",
    workflow: "Centralized zoning certification registry & land-use reporting workflows.",
    color: "#A78BFA",
  },
  {
    id: "wp-bplo",
    slug: "bplo-compliance-systems",
    code: "BPLO-04",
    label: "BPLO Compliance",
    x: 222,
    y: 238,
    lat: "10.5268°N",
    lng: "122.8364°E",
    workflow: "Inter-office licensing compliance tracking and inspection coordination.",
    color: "#38BDF8",
  },
];

function GisRadarWorkbench({ projects }: { projects: Project[] }) {
  const [selectedId, setSelectedId] = useState<string>(WAYPOINTS[0].id);
  const [sweepActive, setSweepActive] = useState(true);
  const [cursorCoords, setCursorCoords] = useState({
    lat: "10.5380°N",
    lng: "122.8380°E",
    x: 245,
    y: 155,
    hovering: false,
  });

  const activeWp = WAYPOINTS.find((w) => w.id === selectedId) || WAYPOINTS[0];
  const matchedProject = projects.find((p) => p.slug === activeWp.slug);

  const handleSvgMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width) * 480;
    const ry = ((e.clientY - rect.top) / rect.height) * 300;
    const lat = (10.55 - (ry / 300) * 0.032).toFixed(4);
    const lng = (122.818 + (rx / 480) * 0.042).toFixed(4);
    setCursorCoords({
      lat: `${lat}°N`,
      lng: `${lng}°E`,
      x: rx,
      y: ry,
      hovering: true,
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Interactive SVG Radar Viewport */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#060911] p-4 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-300">
              Bago City · Spatial Grid
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[11px] text-[#2DD4BF]">
              {cursorCoords.lat} · {cursorCoords.lng}
            </span>
            <button
              type="button"
              onClick={() => setSweepActive((s) => !s)}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300 hover:border-white/25"
            >
              Sweep: {sweepActive ? "ON" : "OFF"}
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 480 300"
          onMouseMove={handleSvgMove}
          onMouseLeave={() => setCursorCoords((c) => ({ ...c, hovering: false }))}
          className="h-[270px] w-full cursor-crosshair rounded-xl border border-white/10 bg-[#080c16] sm:h-[300px]"
          role="img"
          aria-label="Interactive Bago City GIS Geotagging Radar with clickable LGU project waypoints"
        >
          <defs>
            <pattern id="gis-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="rgba(148,163,184,0.09)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="sweep-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(45,212,191,0.18)" />
              <stop offset="100%" stopColor="rgba(45,212,191,0)" />
            </radialGradient>
          </defs>

          <rect width="480" height="300" fill="url(#gis-grid)" />

          {/* Topographic contour rings */}
          <ellipse
            cx="240"
            cy="155"
            rx="185"
            ry="112"
            fill="none"
            stroke="rgba(96,165,250,0.12)"
            strokeDasharray="4 6"
          />
          <ellipse
            cx="240"
            cy="155"
            rx="120"
            ry="74"
            fill="none"
            stroke="rgba(96,165,250,0.16)"
          />
          <ellipse
            cx="240"
            cy="155"
            rx="56"
            ry="36"
            fill="none"
            stroke="rgba(45,212,191,0.2)"
          />

          {/* stylized road / parcel vectors */}
          <path
            d="M 45 225 Q 150 180, 245 128 T 435 88"
            fill="none"
            stroke="rgba(148,163,184,0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M 92 75 Q 200 140, 222 238 T 395 255"
            fill="none"
            stroke="rgba(148,163,184,0.18)"
            strokeWidth="1.2"
          />

          {/* Radar Sweep */}
          {sweepActive ? (
            <g className="animate-radar-spin" style={{ transformOrigin: "240px 155px" }}>
              <path
                d="M 240 155 L 240 30 A 125 125 0 0 1 348 92 Z"
                fill="url(#sweep-grad)"
              />
              <line
                x1="240"
                y1="155"
                x2="240"
                y2="30"
                stroke="rgba(45,212,191,0.5)"
                strokeWidth="1.2"
              />
            </g>
          ) : null}

          {/* Dynamic pointer crosshair */}
          {cursorCoords.hovering ? (
            <g pointerEvents="none" opacity="0.45">
              <line
                x1={cursorCoords.x}
                y1="0"
                x2={cursorCoords.x}
                y2="300"
                stroke="#60A5FA"
                strokeWidth="0.7"
                strokeDasharray="3 3"
              />
              <line
                x1="0"
                y1={cursorCoords.y}
                x2="480"
                y2={cursorCoords.y}
                stroke="#60A5FA"
                strokeWidth="0.7"
                strokeDasharray="3 3"
              />
            </g>
          ) : null}

          {/* Clickable Waypoints */}
          {WAYPOINTS.map((wp) => {
            const isSelected = wp.id === activeWp.id;
            return (
              <g
                key={wp.id}
                onClick={() => setSelectedId(wp.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(wp.id);
                  }
                }}
              >
                {isSelected ? (
                  <>
                    <circle
                      cx={wp.x}
                      cy={wp.y}
                      r="20"
                      fill="none"
                      stroke={wp.color}
                      strokeWidth="1"
                      strokeDasharray="3 3"
                      opacity="0.85"
                    />
                    <circle cx={wp.x} cy={wp.y} r="12" fill={wp.color} opacity="0.2" />
                  </>
                ) : (
                  <circle cx={wp.x} cy={wp.y} r="11" fill={wp.color} opacity="0.1" />
                )}
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r={isSelected ? "5.5" : "4.5"}
                  fill={wp.color}
                  stroke="#080c16"
                  strokeWidth="1.5"
                />
                <text
                  x={wp.x + 12}
                  y={wp.y - 6}
                  fill={isSelected ? "#f8fafc" : "#94a3b8"}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {wp.code}
                </text>
              </g>
            );
          })}
        </svg>

        <p className="mt-2.5 flex items-center justify-between gap-2 font-mono-tech text-[10px] text-slate-400">
          <span>Click any waypoint pin to inspect its LGU system architecture.</span>
          <span className="hidden sm:inline">Illustrative demo coords · Live LGU data confidential</span>
        </p>
      </div>

      {/* Right Inspection Telemetry Card */}
      <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6 lg:col-span-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-teal)]">
              <Crosshair className="h-3 w-3" />
              Waypoint {activeWp.code}
            </span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--text-muted)]">
              <Lock className="h-3 w-3" />
              Deployed (LGU)
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
            {matchedProject?.title || activeWp.label}
          </h3>

          <p className="mt-2 font-mono-tech text-xs text-[var(--accent-primary)]">
            {activeWp.lat} · {activeWp.lng}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {activeWp.workflow}
          </p>

          {matchedProject ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {matchedProject.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : null}

          {/* Quick waypoint buttons */}
          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-4">
            {WAYPOINTS.map((wp) => (
              <button
                key={wp.id}
                type="button"
                onClick={() => setSelectedId(wp.id)}
                className={cn(
                  "rounded-lg border px-2.5 py-1.5 text-left font-mono-tech text-[11px] transition-colors",
                  wp.id === activeWp.id
                    ? "border-[var(--accent-primary)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {wp.code} · {wp.label.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-4">
          <Link
            href={`/projects/${activeWp.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:brightness-110"
          >
            Inspect Full Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function AetherToneDspWorkbench({ aetherProject }: { aetherProject?: Project }) {
  const [playing, setPlaying] = useState(false);
  const [waveform, setWaveform] = useState<WaveformType>("sine");
  const [freq, setFreq] = useState(432);
  const [volume, setVolume] = useState(0.12);
  const [binaural, setBinaural] = useState(false);
  const [vizMode, setVizMode] = useState<"oscilloscope" | "spectrum">("oscilloscope");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscLRef = useRef<OscillatorNode | null>(null);
  const oscRRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopAudio = () => {
    const ctx = audioCtxRef.current;
    const gain = gainRef.current;
    if (ctx && gain) {
      try {
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      } catch {}
    }
    setTimeout(() => {
      try {
        oscLRef.current?.stop();
        oscRRef.current?.stop();
        oscLRef.current?.disconnect();
        oscRRef.current?.disconnect();
      } catch {}
      oscLRef.current = null;
      oscRRef.current = null;
    }, 90);
    setPlaying(false);
  };

  const startAudio = async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = audioCtxRef.current || new AudioCtx();
    audioCtxRef.current = ctx;
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.12);

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.82;

    const oscL = ctx.createOscillator();
    oscL.type = waveform;
    oscL.frequency.setValueAtTime(freq, ctx.currentTime);

    const oscR = ctx.createOscillator();
    oscR.type = waveform;
    oscR.frequency.setValueAtTime(binaural ? freq + 10 : freq, ctx.currentTime);

    if (typeof ctx.createStereoPanner === "function") {
      const panL = ctx.createStereoPanner();
      panL.pan.setValueAtTime(binaural ? -0.85 : 0, ctx.currentTime);
      const panR = ctx.createStereoPanner();
      panR.pan.setValueAtTime(binaural ? 0.85 : 0, ctx.currentTime);
      oscL.connect(panL).connect(masterGain);
      oscR.connect(panR).connect(masterGain);
    } else {
      oscL.connect(masterGain);
    }

    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    oscL.start();
    oscR.start();

    oscLRef.current = oscL;
    oscRRef.current = oscR;
    gainRef.current = masterGain;
    analyserRef.current = analyser;
    setPlaying(true);
  };

  // Sync live parameter changes smoothly without clicks
  useEffect(() => {
    const ctx = audioCtxRef.current;
    if (!ctx || !playing) return;
    if (oscLRef.current) {
      oscLRef.current.type = waveform;
      oscLRef.current.frequency.setTargetAtTime(freq, ctx.currentTime, 0.03);
    }
    if (oscRRef.current) {
      oscRRef.current.type = waveform;
      oscRRef.current.frequency.setTargetAtTime(
        binaural ? freq + 10 : freq,
        ctx.currentTime,
        0.03
      );
    }
    if (gainRef.current) {
      gainRef.current.gain.setTargetAtTime(volume, ctx.currentTime, 0.04);
    }
  }, [freq, waveform, volume, binaural, playing]);

  // Clean up AudioContext on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      try {
        oscLRef.current?.stop();
        oscRRef.current?.stop();
        audioCtxRef.current?.close();
      } catch {}
    };
  }, []);

  // 60fps Canvas Visualizer (real AnalyserNode when playing, calm idle wave when muted)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    let phase = 0;
    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      // Subtle centerline
      ctx2d.strokeStyle = "rgba(148,163,184,0.14)";
      ctx2d.lineWidth = 1;
      ctx2d.beginPath();
      ctx2d.moveTo(0, h / 2);
      ctx2d.lineTo(w, h / 2);
      ctx2d.stroke();

      const analyser = analyserRef.current;
      if (playing && analyser) {
        if (vizMode === "oscilloscope") {
          const data = new Uint8Array(analyser.fftSize);
          analyser.getByteTimeDomainData(data);

          const grad = ctx2d.createLinearGradient(0, 0, w, 0);
          grad.addColorStop(0, "#60A5FA");
          grad.addColorStop(0.5, "#8B5CF6");
          grad.addColorStop(1, "#2DD4BF");

          ctx2d.strokeStyle = grad;
          ctx2d.lineWidth = 2.2;
          ctx2d.beginPath();
          const slice = w / data.length;
          for (let i = 0; i < data.length; i++) {
            const v = data[i] / 128.0;
            const y = (v * h) / 2;
            if (i === 0) ctx2d.moveTo(0, y);
            else ctx2d.lineTo(i * slice, y);
          }
          ctx2d.stroke();
        } else {
          const bins = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteFrequencyData(bins);
          const barCount = 48;
          const barW = w / barCount - 3;
          for (let i = 0; i < barCount; i++) {
            const val = bins[i * 2] / 255;
            const barH = Math.max(4, val * (h - 24));
            ctx2d.fillStyle = i % 2 === 0 ? "rgba(96,165,250,0.85)" : "rgba(45,212,191,0.85)";
            ctx2d.fillRect(i * (barW + 3), h - barH - 8, barW, barH);
          }
        }
      } else {
        // Calm idle preview wave
        ctx2d.strokeStyle = "rgba(96,165,250,0.45)";
        ctx2d.lineWidth = 1.6;
        ctx2d.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const t = (x / w) * Math.PI * 6 + phase;
          const y = h / 2 + Math.sin(t) * 18 * Math.sin((x / w) * Math.PI);
          if (x === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        phase += 0.035;
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, vizMode]);

  const applyPreset = (hz: number, enableBinaural = false) => {
    setFreq(hz);
    setBinaural(enableBinaural);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Live Canvas Visualizer */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#060911] p-4 sm:p-5 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                playing ? "animate-pulse bg-[#2DD4BF]" : "bg-slate-500"
              }`}
            />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-300">
              AetherTone Web Audio DSP · {playing ? "LIVE SIGNAL" : "STANDBY (MUTED)"}
            </span>
          </div>
          <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5 font-mono-tech text-[10px]">
            <button
              type="button"
              onClick={() => setVizMode("oscilloscope")}
              className={cn(
                "rounded-md px-2.5 py-1 transition-colors",
                vizMode === "oscilloscope" ? "bg-[#60A5FA] text-slate-950 font-semibold" : "text-slate-300"
              )}
            >
              Oscilloscope
            </button>
            <button
              type="button"
              onClick={() => setVizMode("spectrum")}
              className={cn(
                "rounded-md px-2.5 py-1 transition-colors",
                vizMode === "spectrum" ? "bg-[#2DD4BF] text-slate-950 font-semibold" : "text-slate-300"
              )}
            >
              FFT Spectrum
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={640}
          height={230}
          className="h-[220px] w-full rounded-xl border border-white/10 bg-[#080c16]"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-slate-400">
          <span>
            L: <strong className="text-white">{freq} Hz</strong> · R:{" "}
            <strong className="text-[#2DD4BF]">{binaural ? freq + 10 : freq} Hz</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Headphones className="h-3.5 w-3.5 text-[#60A5FA]" />
            {binaural ? "Binaural Alpha (+10 Hz stereo split)" : "Mono-centered DSP oscillator"}
          </span>
        </div>
      </div>

      {/* DSP Controls Panel */}
      <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6 lg:col-span-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => (playing ? stopAudio() : startAudio())}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all",
                playing
                  ? "border border-rose-400/40 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25"
                  : "bg-[var(--accent-primary)] text-slate-950 hover:brightness-110"
              )}
            >
              {playing ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Stop Signal" : "Start Audio Signal"}
            </button>

            <div className="flex items-center gap-2">
              <Volume2 className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              <input
                type="range"
                min={0.02}
                max={0.3}
                step={0.01}
                value={volume}
                aria-label="Output gain"
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-20 accent-[#60A5FA]"
              />
            </div>
          </div>

          {/* Waveform selector */}
          <div>
            <p className="mb-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Oscillator Waveform
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {(["sine", "triangle", "sawtooth", "square"] as WaveformType[]).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWaveform(w)}
                  className={cn(
                    "rounded-lg border px-2 py-1.5 font-mono-tech text-[11px] capitalize transition-colors",
                    waveform === w
                      ? "border-[var(--accent-primary)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  )}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Frequency slider */}
          <div>
            <div className="mb-1.5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em]">
              <span className="text-[var(--text-muted)]">Frequency</span>
              <span className="text-[var(--accent-primary)]">{freq} Hz</span>
            </div>
            <input
              type="range"
              min={110}
              max={880}
              step={1}
              value={freq}
              aria-label="Oscillator frequency"
              onChange={(e) => setFreq(Number(e.target.value))}
              className="w-full accent-[#60A5FA]"
            />
          </div>

          {/* Presets */}
          <div>
            <p className="mb-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Acoustic Presets
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "256 Hz", hz: 256, bin: false },
                { label: "432 Hz", hz: 432, bin: false },
                { label: "528 Hz", hz: 528, bin: false },
                { label: "Binaural Alpha +10Hz", hz: 220, bin: true },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p.hz, p.bin)}
                  className={cn(
                    "rounded-lg border px-2.5 py-1 font-mono-tech text-[10px] transition-colors",
                    freq === p.hz && binaural === p.bin
                      ? "border-[var(--accent-teal)] bg-[var(--accent-teal)]/15 text-[var(--accent-teal)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <Link
            href="/projects/aethertone-studio"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
          >
            AetherTone Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          {aetherProject?.githubUrl ? (
            <a
              href={aetherProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <GithubIcon className="h-3 w-3" />
              Source Code
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function EngineeringLabSection({ projects }: { projects: Project[] }) {
  const [mode, setMode] = useState<LabMode>("gis");
  const aetherProject = projects.find((p) => p.slug === "aethertone-studio");

  return (
    <section
      id="engineering-lab"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="Interactive Engineering Lab"
            title="Don't just read the code—"
            accent="test the craft live."
            description="Two lightweight, real-time browser workbenches built directly from my LGU GIS geotagging work and my open-source AetherTone Web Audio DSP studio."
          />

          {/* Sliding Mode Switcher */}
          <div className="mb-12 inline-flex self-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5">
            {(
              [
                { id: "gis", label: "GIS Geotagging Radar", icon: Radio },
                { id: "dsp", label: "AetherTone Audio DSP", icon: Waves },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={cn(
                    "relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-colors",
                    active
                      ? "text-slate-950 font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="engineering-lab-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[var(--accent-primary)]"
                    />
                  ) : null}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="surface-card rounded-3xl p-4 sm:p-6">
          {mode === "gis" ? (
            <GisRadarWorkbench projects={projects} />
          ) : (
            <AetherToneDspWorkbench aetherProject={aetherProject} />
          )}
        </div>

        <p className="mt-4 flex items-center gap-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
          <Activity className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
          Zero external APIs required—rendered natively with SVG telemetry and the Web Audio API.
        </p>
      </div>
    </section>
  );
}

