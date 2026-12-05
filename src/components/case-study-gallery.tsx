"use client";

import React, { useState } from "react";
import { Maximize2, X } from "lucide-react";
import { ProjectScreenshot } from "@/types/portfolio";

export function CaseStudyGallery({ screenshots }: { screenshots: ProjectScreenshot[] }) {
  const [active, setActive] = useState<ProjectScreenshot | null>(null);

  if (!screenshots.length) return null;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {screenshots.map((shot) => (
          <button
            key={shot.id}
            type="button"
            onClick={() => setActive(shot)}
            className="surface-card group relative overflow-hidden rounded-2xl text-left transition-all hover:border-[var(--border-strong)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shot.url}
                alt={shot.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950/75 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <p className="text-xs font-medium text-[var(--text-primary)]">{shot.caption}</p>
              <span className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                {shot.device}
              </span>
            </div>
          </button>
        ))}
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[var(--bg-surface)]"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close fullscreen view"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/80 text-white hover:bg-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.url}
              alt={active.caption}
              className="max-h-[80vh] w-full object-contain bg-slate-950"
            />
            <div className="px-5 py-3 text-sm text-[var(--text-primary)]">{active.caption}</div>
          </div>
        </div>
      ) : null}
    </>
  );
}

