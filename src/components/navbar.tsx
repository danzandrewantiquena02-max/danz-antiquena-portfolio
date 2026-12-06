"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Command, Download, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { ProfileData } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { smoothScrollToId } from "@/lib/smooth-scroll";

const NAV_ITEMS = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Lab", href: "/#engineering-lab", id: "engineering-lab" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Résumé", href: "/resume", id: "resume" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export function Navbar({ profile }: { profile: ProfileData }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (pathname !== "/") return;
      const sections = [
        "home",
        "about",
        "engineering-lab",
        "projects",
        "skills",
        "experience",
        "contact",
      ];

      // If scrolled to the very bottom of the page, highlight Contact
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const threshold = 180;
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      setActiveSection(id);
      setMobileOpen(false);
      smoothScrollToId(id);
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-40 px-4 pt-4 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "surface-glass shadow-[0_14px_44px_-16px_rgba(0,0,0,0.65)]"
            : "border border-transparent bg-transparent"
        )}
      >
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label={profile.fullName}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] font-display text-sm font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:border-[var(--accent-primary)]">
            {profile.monogram || "DA"}
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold leading-none text-[var(--text-primary)]">
              {profile.fullName}
            </p>
            <p className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Software &amp; GIS Engineer
            </p>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.href === "/resume" && pathname === "/resume") ||
              (pathname === "/" && activeSection === item.id) ||
              (item.id === "projects" && pathname.startsWith("/projects"));
            const isHashOnHome = pathname === "/" && item.href.startsWith("/#");
            if (isHashOnHome) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("danz:open-cmd"))}
            aria-label="Open command palette"
            title="Quick search & actions (Ctrl+K)"
            className="hidden h-9 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 font-mono-tech text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={profile.resumePdfUrl || "/resume"}
            download={profile.resumePdfUrl ? true : undefined}
            className="hidden items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-slate-950 transition-all hover:brightness-110 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="surface-glass mx-auto mt-2 max-w-6xl rounded-2xl p-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) =>
              pathname === "/" && item.href.startsWith("/#") ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-elevated)]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-elevated)]"
                >
                  {item.label}
                </Link>
              )
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.dispatchEvent(new Event("danz:open-cmd"));
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
            >
              <Command className="h-4 w-4 text-[var(--accent-primary)]" />
              Quick Search (Ctrl+K)
            </button>
            <a
              href={profile.resumePdfUrl || "/resume"}
              download={profile.resumePdfUrl ? true : undefined}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <Download className="h-4 w-4" />
              Download Résumé (PDF)
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
