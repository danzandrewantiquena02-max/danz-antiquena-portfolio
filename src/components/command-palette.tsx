"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Code2,
  Compass,
  Copy,
  Download,
  FileText,
  FolderKanban,
  Lock,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { ProfileData, Project, SkillGroup } from "@/types/portfolio";
import { useTheme } from "@/components/theme-provider";
import { GithubIcon } from "@/components/ui/brand-icons";
import { smoothScrollToId } from "@/lib/smooth-scroll";

interface CommandItem {
  id: string;
  group: "Quick Actions" | "Projects" | "Skills & Stack" | "Navigation";
  title: string;
  subtitle: string;
  keywords: string;
  badge?: string;
  confidential?: boolean;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  profile,
  projects,
  skills,
}: {
  profile: ProfileData;
  projects: Project[];
  skills: SkillGroup[];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }
      if (
        e.key === "/" &&
        !open &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target instanceof HTMLSelectElement)
      ) {
        e.preventDefault();
        setOpen(true);
        return;
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("danz:open-cmd", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("danz:open-cmd", onCustomOpen);
    };
  }, [isAdmin, open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const commands = useMemo<CommandItem[]>(() => {
    const published = projects
      .filter((p) => p.published)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const actions: CommandItem[] = [
      {
        id: "act-copy-email",
        group: "Quick Actions",
        title: copiedEmail ? "Email Copied to Clipboard!" : "Copy Email Address",
        subtitle: profile.email,
        keywords: "email contact copy recruiter hire mail",
        icon: copiedEmail ? (
          <Check className="h-4 w-4 text-[var(--accent-teal)]" />
        ) : (
          <Copy className="h-4 w-4 text-[var(--accent-primary)]" />
        ),
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            setOpen(false);
          }, 800);
        },
      },
      {
        id: "act-resume-pdf",
        group: "Quick Actions",
        title: "Download Designed Résumé (PDF)",
        subtitle: "Instant PDF download of Danz Andrew Antiqueña's CV",
        keywords: "cv resume pdf download hire",
        icon: <Download className="h-4 w-4 text-[var(--accent-teal)]" />,
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resumePdfUrl || "/resume";
          a.download = "";
          a.click();
          setOpen(false);
        },
      },
      {
        id: "act-lab",
        group: "Quick Actions",
        title: "Open Live Engineering Lab",
        subtitle: "Interactive Bago City GIS Radar & Web Audio DSP Synthesizer",
        keywords: "lab sandbox interactive gis radar synth audio demo",
        badge: "Interactive",
        icon: <Sparkles className="h-4 w-4 text-[var(--accent-secondary)]" />,
        run: () => {
          setOpen(false);
          if (pathname === "/") {
            smoothScrollToId("engineering-lab");
          } else {
            router.push("/#engineering-lab");
          }
        },
      },
      {
        id: "act-github",
        group: "Quick Actions",
        title: "Open GitHub Profile",
        subtitle: `github.com/${profile.githubUsername}`,
        keywords: "github repos open source code",
        icon: <GithubIcon className="h-4 w-4 text-[var(--text-primary)]" />,
        run: () => {
          window.open(profile.githubUrl, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "act-theme",
        group: "Quick Actions",
        title: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        subtitle: "Toggle visual color system",
        keywords: "theme dark light mode appearance",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4 text-amber-300" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-400" />
          ),
        run: () => {
          toggleTheme();
          setOpen(false);
        },
      },
    ];

    const projectItems: CommandItem[] = published.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      title: p.title,
      subtitle: `${p.category} · ${p.technologies.slice(0, 4).join(", ")}`,
      keywords: `${p.title} ${p.category} ${p.status} ${p.technologies.join(" ")}`,
      badge: p.status,
      confidential: p.confidential,
      icon: <FolderKanban className="h-4 w-4 text-[var(--accent-primary)]" />,
      run: () => {
        setOpen(false);
        router.push(`/projects/${p.slug}`);
      },
    }));

    const skillItems: CommandItem[] = skills.flatMap((group) =>
      group.items.map((item) => ({
        id: `skill-${group.id}-${item.name}`,
        group: "Skills & Stack",
        title: item.name,
        subtitle: `${group.category} · ${item.context}`,
        keywords: `${item.name} ${group.category} ${item.context}`,
        icon: <Code2 className="h-4 w-4 text-[var(--accent-teal)]" />,
        run: () => {
          setOpen(false);
          if (pathname !== "/") {
            router.push("/#skills");
          } else {
            smoothScrollToId("skills");
          }
          setTimeout(() => {
            window.dispatchEvent(
              new CustomEvent("danz:select-skill", { detail: item.name })
            );
          }, 160);
        },
      }))
    );

    const navItems: CommandItem[] = [
      { label: "Home", href: "/#home", icon: <Compass className="h-4 w-4" /> },
      { label: "About Me", href: "/#about", icon: <Terminal className="h-4 w-4" /> },
      { label: "Engineering Lab", href: "/#engineering-lab", icon: <Sparkles className="h-4 w-4" /> },
      { label: "Selected Work", href: "/#projects", icon: <FolderKanban className="h-4 w-4" /> },
      { label: "Technical Skills", href: "/#skills", icon: <Code2 className="h-4 w-4" /> },
      { label: "Experience", href: "/#experience", icon: <FileText className="h-4 w-4" /> },
      { label: "Interactive Résumé", href: "/resume", icon: <FileText className="h-4 w-4" /> },
      { label: "Contact", href: "/#contact", icon: <ArrowRight className="h-4 w-4" /> },
    ].map((n) => ({
      id: `nav-${n.label}`,
      group: "Navigation",
      title: n.label,
      subtitle: n.href,
      keywords: n.label.toLowerCase(),
      icon: n.icon,
      run: () => {
        setOpen(false);
        if (pathname === "/" && n.href.startsWith("/#")) {
          const targetId = n.href.slice(2);
          smoothScrollToId(targetId);
        } else {
          router.push(n.href);
        }
      },
    }));

    return [...actions, ...projectItems, ...skillItems, ...navItems];
  }, [projects, skills, profile, copiedEmail, theme, toggleTheme, router, pathname]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Show compact curated list before user types
      return [
        ...commands.filter((c) => c.group === "Quick Actions"),
        ...commands.filter((c) => c.group === "Projects").slice(0, 5),
        ...commands.filter((c) => c.group === "Navigation").slice(0, 4),
      ];
    }
    return commands
      .filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.keywords.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [commands, query]);

  const clampedIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[clampedIndex]) {
      e.preventDefault();
      filtered[clampedIndex].run();
    }
  };

  if (isAdmin) return null;

  const groupedOrder: CommandItem["group"][] = [
    "Quick Actions",
    "Projects",
    "Skills & Stack",
    "Navigation",
  ];

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass w-full max-w-2xl overflow-hidden rounded-2xl shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search projects, tech (GIS, SQLite, Electron), or actions..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="rounded-lg border border-[var(--border-subtle)] p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-secondary)]">
                  No matching projects, skills, or actions for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                groupedOrder.map((group) => {
                  const items = filtered.filter((item) => item.group === group);
                  if (!items.length) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        {group}
                      </p>
                      {items.map((item) => {
                        const globalIdx = filtered.findIndex((f) => f.id === item.id);
                        const isActive = globalIdx === clampedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.run}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              isActive
                                ? "bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]"
                                : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                                {item.icon}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                                  {item.title}
                                </p>
                                <p className="truncate text-xs text-[var(--text-muted)]">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              {item.confidential ? (
                                <Lock className="h-3 w-3 text-[var(--text-muted)]" />
                              ) : null}
                              {item.badge ? (
                                <span className="hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)] sm:inline-block">
                                  {item.badge}
                                </span>
                              ) : null}
                              <ArrowRight
                                className={`h-3.5 w-3.5 transition-transform ${
                                  isActive
                                    ? "translate-x-0.5 text-[var(--accent-primary)]"
                                    : "opacity-30"
                                }`}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-4 py-2 font-mono-tech text-[10px] text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <span>Recruiter Quick-Jump · Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

