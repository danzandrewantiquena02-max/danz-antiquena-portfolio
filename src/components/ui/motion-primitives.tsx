"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="no-print fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#60A5FA] via-[#8B5CF6] to-[#2DD4BF]"
      style={{ scaleX }}
    />
  );
}

/**
 * Continuous scroll-driven section transition: smoothly lifts and settles
 * sections as they enter the viewport. Never reaches opacity 0 so anchor jumps
 * always render cleanly.
 */
export function ScrollRevealSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.98", "start 0.58"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.5,
  });

  const y = useTransform(smooth, [0, 1], [32, 0]);
  const scale = useTransform(smooth, [0, 1], [0.98, 1]);
  const opacity = useTransform(smooth, [0, 1], [0.5, 1]);

  return (
    <motion.div
      ref={ref}
      style={
        prefersReduced
          ? { y: 0, scale: 1, opacity: 1 }
          : { y, scale, opacity }
      }
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tactile scroll-triggered card/header reveal: smooth upward glide + scale
 * settle under standard motion, and guaranteed crisp opacity: 1 under
 * prefers-reduced-motion (no stale SSR inline styles).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0.4, y, scale: 0.98 }}
      animate={prefersReduced ? { opacity: 1, y: 0, scale: 1 } : undefined}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: prefersReduced ? 0 : 0.55,
        delay: prefersReduced ? 0 : delay,
        ease: [0.19, 1, 0.22, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  index,
  title,
  accent,
  description,
  align = "left",
}: {
  eyebrow: string;
  index?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          {index ? `${index} / ` : ""}
          {eyebrow}
        </span>
        <span
          aria-hidden="true"
          className="h-px w-12 bg-gradient-to-r from-[var(--accent-primary)]/60 to-transparent"
        />
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.06]">
        {title}{" "}
        {accent ? <span className="text-metallic">{accent}</span> : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

/**
 * Zero-rerender GPU cursor-spotlight BentoCard with hairline border illumination.
 */
export function BentoCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        "surface-card spotlight-card group overflow-hidden rounded-2xl p-6 transition-transform duration-300 ease-out hover:-translate-y-0.5",
        className
      )}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Subtle magnetic button wrapper (3-5px tactile spring pull + press detent).
 */
export function MagneticWrap({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
        setOffset({
          x: Math.max(-5, Math.min(5, dx)),
          y: Math.max(-5, Math.min(5, dy)),
        });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Recruiter one-click Copy Email button with instant visual feedback.
 */
export function CopyEmailButton({
  email,
  variant = "pill",
  className,
}: {
  email: string;
  variant?: "pill" | "inline";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]",
          className
        )}
      >
        {copied ? (
          <Check className="h-4 w-4 text-[var(--accent-teal)]" />
        ) : (
          <Mail className="h-4 w-4" />
        )}
        <span>{copied ? "Email copied!" : email}</span>
        {!copied ? <Copy className="h-3 w-3 opacity-60" /> : null}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--accent-primary)]",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
          <span className="text-[var(--accent-teal)]">Copied Email</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
