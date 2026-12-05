"use client";

import React from "react";
import { Download, Printer } from "lucide-react";

export function ResumeActions({ pdfUrl }: { pdfUrl: string }) {
  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      {pdfUrl ? (
        <a
          href={pdfUrl}
          download
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
        >
          <Download className="h-4 w-4" />
          Download Designed PDF
        </a>
      ) : null}
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
      >
        <Printer className="h-4 w-4 text-[var(--accent-primary)]" />
        Print Layout
      </button>
    </div>
  );
}

