"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Plus,
  Save,
  Settings,
  Trash2,
  Upload,
  User,
  AlertTriangle,
} from "lucide-react";
import {
  PortfolioData,
  Project,
  ProjectCategory,
  ProjectStatus,
} from "@/types/portfolio";
import { formatShortDate, slugify } from "@/lib/utils";
import { CustomSelect } from "@/components/ui/custom-select";

type AdminTab =
  | "overview"
  | "profile"
  | "projects"
  | "experience"
  | "education"
  | "inquiries"
  | "settings";

const CATEGORIES: ProjectCategory[] = [
  "GIS & Government",
  "Full-Stack & Web",
  "Desktop & Native",
  "AI & Media",
  "Business Automation",
  "Mobile Applications",
  "Personal Projects",
  "Experimental Projects",
];

const STATUSES: ProjectStatus[] = [
  "Deployed (LGU)",
  "Completed · Open Source",
  "In Development",
  "Planned / Conceptual",
];

export function AdminDashboardClient({
  initialData,
  adminEmail,
  supabaseEnabled,
  usingDefaultCredentials,
}: {
  initialData: PortfolioData;
  adminEmail: string;
  supabaseEnabled: boolean;
  usingDefaultCredentials: boolean;
}) {
  const router = useRouter();
  const [data, setData] = useState<PortfolioData>(initialData);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialData.projects[0]?.id || ""
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const handleSave = async (nextData: PortfolioData = data) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextData),
      });
      if (!res.ok) {
        showToast("Error: Failed to save changes.");
        return;
      }
      const result = await res.json();
      setData(result.data);
      showToast("Saved & published to live portfolio.");
    } catch {
      showToast("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleUploadFile = async (file: File): Promise<string | null> => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Upload failed.");
        return null;
      }
      showToast(`Uploaded ${json.filename}`);
      return json.url as string;
    } catch {
      showToast("Upload failed.");
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const selectedProject = data.projects.find((p) => p.id === selectedProjectId);

  const updateProject = (id: string, patch: Partial<Project>) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const addNewProject = () => {
    const id = `proj-${Date.now()}`;
    const newProj: Project = {
      id,
      slug: `new-project-${Date.now().toString().slice(-4)}`,
      title: "Untitled Project",
      tagline: "Short positioning headline for this software project.",
      shortDescription: "Concise overview of what this project does and who it serves.",
      category: "Full-Stack & Web",
      status: "In Development",
      featured: false,
      published: false,
      confidential: false,
      sortOrder: data.projects.length + 1,
      year: String(new Date().getFullYear()),
      role: "Full-Stack Developer",
      clientOrContext: "Personal / Client Project",
      accentColor: "#60A5FA",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      screenshots: [],
      caseStudy: {
        overview: "",
        problemStatement: "",
        solution: "",
        responsibilities: [],
        coreFeatures: [],
        developmentProcess: [],
        architectureNotes: "",
        challenges: [],
        outcomes: [],
      },
    };
    setData((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
    setSelectedProjectId(id);
    setActiveTab("projects");
  };

  const moveProject = (index: number, direction: -1 | 1) => {
    const sorted = [...data.projects].sort((a, b) => a.sortOrder - b.sortOrder);
    const target = index + direction;
    if (target < 0 || target >= sorted.length) return;
    const temp = sorted[index];
    sorted[index] = sorted[target];
    sorted[target] = temp;
    const reordered = sorted.map((p, idx) => ({ ...p, sortOrder: idx + 1 }));
    setData((prev) => ({ ...prev, projects: reordered }));
  };

  const deleteProject = (id: string) => {
    const remaining = data.projects.filter((p) => p.id !== id);
    setData((prev) => ({ ...prev, projects: remaining }));
    setSelectedProjectId(remaining[0]?.id || "");
  };

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "profile", label: "Profile & About", icon: User },
    { id: "projects", label: "Projects", icon: FolderKanban, badge: data.projects.length },
    { id: "experience", label: "Experience & Skills", icon: Briefcase },
    { id: "education", label: "Education & Certs", icon: GraduationCap },
    {
      id: "inquiries",
      label: "Inquiries Inbox",
      icon: Inbox,
      badge: data.inquiries.filter((i) => i.status === "new").length || undefined,
    },
    { id: "settings", label: "Settings & SEO", icon: Settings },
  ];

  const sortedProjects = [...data.projects].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] font-display text-xs font-bold">
              {data.profile.monogram || "DA"}
            </span>
            <div>
              <p className="font-display text-sm font-semibold">Portfolio CMS Dashboard</p>
              <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">{adminEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </Link>

            <button
              type="button"
              onClick={() => handleSave()}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:brightness-110 disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save All Changes
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-rose-400/40 hover:text-rose-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-slate-900/95 px-4 py-3 text-xs font-medium text-emerald-200 shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      ) : null}

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav className="surface-card space-y-1 rounded-2xl p-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? "bg-[var(--accent-primary)] text-slate-950 font-semibold"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined ? (
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono-tech text-[10px] ${
                        activeTab === item.id
                          ? "bg-slate-950/20 text-slate-950"
                          : "bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {usingDefaultCredentials ? (
            <div className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs text-amber-200">
              <p className="flex items-center gap-1.5 font-semibold">
                <AlertTriangle className="h-4 w-4" />
                Local Dev Credentials Active
              </p>
              <p className="mt-1 opacity-90">
                Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` in `.env.local` before deploying.
              </p>
            </div>
          ) : null}
        </aside>

        {/* Main Panel */}
        <section className="lg:col-span-9">
          {/* OVERVIEW */}
          {activeTab === "overview" ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="surface-card rounded-2xl p-5">
                  <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                    Published Projects
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold">
                    {data.projects.filter((p) => p.published).length}
                  </p>
                </div>
                <div className="surface-card rounded-2xl p-5">
                  <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                    Draft Projects
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold">
                    {data.projects.filter((p) => !p.published).length}
                  </p>
                </div>
                <div className="surface-card rounded-2xl p-5">
                  <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                    New Inquiries
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-[var(--accent-teal)]">
                    {data.inquiries.filter((i) => i.status === "new").length}
                  </p>
                </div>
                <div className="surface-card rounded-2xl p-5">
                  <p className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                    Storage Mode
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-[var(--accent-primary)]">
                    {supabaseEnabled ? "Supabase + Local" : "Local JSON Store"}
                  </p>
                </div>
              </div>

              <div className="surface-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-semibold">Quick Actions</h2>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Last saved: {formatShortDate(data.updatedAt)}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={addNewProject}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-slate-950"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add New Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("profile")}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium"
                  >
                    Upload Portrait / Résumé PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("inquiries")}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium"
                  >
                    Review Inquiries ({data.inquiries.length})
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* PROFILE & ABOUT */}
          {activeTab === "profile" ? (
            <div className="surface-card space-y-6 rounded-2xl p-6">
              <h2 className="font-display text-xl font-semibold">Profile, Branding &amp; About Me</h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">Full Name</label>
                  <input
                    type="text"
                    value={data.profile.fullName}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, fullName: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">Monogram</label>
                  <input
                    type="text"
                    value={data.profile.monogram}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, monogram: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">Hero Headline (Line 1)</label>
                  <input
                    type="text"
                    value={data.profile.headlinePrimary}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, headlinePrimary: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">Hero Headline (Accent)</label>
                  <input
                    type="text"
                    value={data.profile.headlineAccent}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, headlineAccent: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">Professional Title</label>
                  <input
                    type="text"
                    value={data.profile.title}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, title: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">Email</label>
                  <input
                    type="email"
                    value={data.profile.email}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, email: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">Location</label>
                  <input
                    type="text"
                    value={data.profile.location}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, location: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">GitHub URL</label>
                  <input
                    type="url"
                    value={data.profile.githubUrl}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, githubUrl: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">LinkedIn URL</label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/your-profile"
                    value={data.profile.linkedinUrl}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, linkedinUrl: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Uploads: Portrait & Résumé PDF */}
              <div className="grid gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <p className="text-xs font-semibold">Profile Portrait Image</p>
                  <p className="mt-1 truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {data.profile.portraitUrl || "Using architectural monogram frame"}
                  </p>
                  <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium">
                    <Upload className="h-3.5 w-3.5" />
                    {uploading ? "Uploading..." : "Upload Portrait"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await handleUploadFile(file);
                        if (url) {
                          setData((prev) => ({
                            ...prev,
                            profile: { ...prev.profile, portraitUrl: url },
                          }));
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <p className="text-xs font-semibold">Downloadable Résumé PDF</p>
                  <p className="mt-1 truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {data.profile.resumePdfUrl || "None uploaded"}
                  </p>
                  <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium">
                    <Upload className="h-3.5 w-3.5" />
                    {uploading ? "Uploading..." : "Upload New PDF"}
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await handleUploadFile(file);
                        if (url) {
                          setData((prev) => ({
                            ...prev,
                            profile: { ...prev.profile, resumePdfUrl: url },
                          }));
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* About Narrative & Bio */}
              <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">About Narrative Lead</label>
                  <textarea
                    rows={2}
                    value={data.about.narrative}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, narrative: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[var(--text-secondary)]">Full Biography</label>
                  <textarea
                    rows={4}
                    value={data.about.bio}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, bio: e.target.value } })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          ) : null}

          {/* PROJECTS & CASE STUDIES */}
          {activeTab === "projects" ? (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="surface-card space-y-2 rounded-2xl p-4 lg:col-span-4">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-display text-sm font-semibold">All Projects</h2>
                  <button
                    type="button"
                    onClick={addNewProject}
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-primary)] px-2.5 py-1 text-[11px] font-semibold text-slate-950"
                  >
                    <Plus className="h-3 w-3" />
                    New
                  </button>
                </div>
                <div className="max-h-[600px] space-y-1.5 overflow-y-auto pr-1">
                  {sortedProjects.map((p, idx) => (
                    <div
                      key={p.id}
                      className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-left transition-colors ${
                        selectedProjectId === p.id
                          ? "border-[var(--accent-primary)] bg-[var(--bg-secondary)]"
                          : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(p.id)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate text-xs font-semibold">{p.title}</p>
                        <p className="mt-0.5 font-mono-tech text-[10px] text-[var(--text-muted)]">
                          {p.published ? "Published" : "Draft"} · {p.status}
                        </p>
                      </button>
                      <div className="flex flex-col gap-0.5">
                        <button
                          type="button"
                          onClick={() => moveProject(idx, -1)}
                          aria-label="Move up"
                          className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          <ArrowUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveProject(idx, 1)}
                          aria-label="Move down"
                          className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          <ArrowDown className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedProject ? (
                <div className="surface-card space-y-5 rounded-2xl p-6 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                    <div>
                      <h2 className="font-display text-lg font-semibold">Edit Project &amp; Case Study</h2>
                      <Link
                        href={`/projects/${selectedProject.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--accent-primary)] hover:underline"
                      >
                        Preview /projects/{selectedProject.slug}
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteProject(selectedProject.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-1.5 text-xs text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs text-[var(--text-secondary)]">Title</label>
                      <input
                        type="text"
                        value={selectedProject.title}
                        onChange={(e) =>
                          updateProject(selectedProject.id, {
                            title: e.target.value,
                            slug: slugify(e.target.value) || selectedProject.slug,
                          })
                        }
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[var(--text-secondary)]">URL Slug</label>
                      <input
                        type="text"
                        value={selectedProject.slug}
                        onChange={(e) =>
                          updateProject(selectedProject.id, { slug: slugify(e.target.value) })
                        }
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 font-mono-tech text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[var(--text-secondary)]">Category</label>
                      <CustomSelect
                        value={selectedProject.category}
                        onChange={(val) =>
                          updateProject(selectedProject.id, {
                            category: val as ProjectCategory,
                          })
                        }
                        options={CATEGORIES}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[var(--text-secondary)]">Status</label>
                      <CustomSelect
                        value={selectedProject.status}
                        onChange={(val) =>
                          updateProject(selectedProject.id, {
                            status: val as ProjectStatus,
                          })
                        }
                        options={STATUSES}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[var(--text-secondary)]">GitHub URL</label>
                      <input
                        type="url"
                        value={selectedProject.githubUrl || ""}
                        onChange={(e) =>
                          updateProject(selectedProject.id, { githubUrl: e.target.value })
                        }
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[var(--text-secondary)]">Live Demo URL</label>
                      <input
                        type="url"
                        value={selectedProject.liveDemoUrl || ""}
                        onChange={(e) =>
                          updateProject(selectedProject.id, { liveDemoUrl: e.target.value })
                        }
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  {/* Flags */}
                  <div className="flex flex-wrap gap-5 text-xs">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedProject.published}
                        onChange={(e) =>
                          updateProject(selectedProject.id, { published: e.target.checked })
                        }
                      />
                      Published publicly
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedProject.featured}
                        onChange={(e) =>
                          updateProject(selectedProject.id, { featured: e.target.checked })
                        }
                      />
                      Featured on homepage
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedProject.confidential}
                        onChange={(e) =>
                          updateProject(selectedProject.id, { confidential: e.target.checked })
                        }
                      />
                      Confidential (LGU / Client)
                    </label>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-[var(--text-secondary)]">
                      Technologies (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={selectedProject.technologies.join(", ")}
                      onChange={(e) =>
                        updateProject(selectedProject.id, {
                          technologies: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-[var(--text-secondary)]">
                      Short Description
                    </label>
                    <textarea
                      rows={2}
                      value={selectedProject.shortDescription}
                      onChange={(e) =>
                        updateProject(selectedProject.id, { shortDescription: e.target.value })
                      }
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-sm"
                    />
                  </div>

                  {/* Screenshot Upload */}
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold">
                        Project Screenshots ({selectedProject.screenshots.length})
                      </p>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium">
                        <Upload className="h-3.5 w-3.5" />
                        Upload Screenshot
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const url = await handleUploadFile(file);
                            if (url) {
                              updateProject(selectedProject.id, {
                                coverImageUrl: selectedProject.coverImageUrl || url,
                                screenshots: [
                                  ...selectedProject.screenshots,
                                  {
                                    id: `shot-${Date.now()}`,
                                    url,
                                    caption: file.name,
                                    device: "desktop",
                                  },
                                ],
                              });
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Case Study Core Fields */}
                  <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                      Case Study Content
                    </p>
                    <div>
                      <label className="mb-1 block text-xs text-[var(--text-secondary)]">Overview</label>
                      <textarea
                        rows={3}
                        value={selectedProject.caseStudy.overview}
                        onChange={(e) =>
                          updateProject(selectedProject.id, {
                            caseStudy: { ...selectedProject.caseStudy, overview: e.target.value },
                          })
                        }
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-[var(--text-secondary)]">Problem Statement</label>
                        <textarea
                          rows={3}
                          value={selectedProject.caseStudy.problemStatement}
                          onChange={(e) =>
                            updateProject(selectedProject.id, {
                              caseStudy: {
                                ...selectedProject.caseStudy,
                                problemStatement: e.target.value,
                              },
                            })
                          }
                          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-[var(--text-secondary)]">Solution</label>
                        <textarea
                          rows={3}
                          value={selectedProject.caseStudy.solution}
                          onChange={(e) =>
                            updateProject(selectedProject.id, {
                              caseStudy: { ...selectedProject.caseStudy, solution: e.target.value },
                            })
                          }
                          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* EXPERIENCE & SKILLS */}
          {activeTab === "experience" ? (
            <div className="surface-card space-y-6 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold">Experience Timeline</h2>
                <button
                  type="button"
                  onClick={() =>
                    setData((prev) => ({
                      ...prev,
                      experience: [
                        ...prev.experience,
                        {
                          id: `exp-${Date.now()}`,
                          organization: "New Organization",
                          position: "Role Title",
                          period: "2026",
                          location: "Philippines",
                          current: false,
                          summary: "",
                          responsibilities: [],
                          contributions: [],
                          relatedProjects: [],
                          technologies: [],
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-slate-950"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Role
                </button>
              </div>

              <div className="space-y-4">
                {data.experience.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-3"
                  >
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => {
                          const next = [...data.experience];
                          next[idx] = { ...exp, position: e.target.value };
                          setData({ ...data, experience: next });
                        }}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium"
                      />
                      <input
                        type="text"
                        value={exp.organization}
                        onChange={(e) => {
                          const next = [...data.experience];
                          next[idx] = { ...exp, organization: e.target.value };
                          setData({ ...data, experience: next });
                        }}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm"
                      />
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) => {
                          const next = [...data.experience];
                          next[idx] = { ...exp, period: e.target.value };
                          setData({ ...data, experience: next });
                        }}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-tech text-xs"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={exp.summary}
                      onChange={(e) => {
                        const next = [...data.experience];
                        next[idx] = { ...exp, summary: e.target.value };
                        setData({ ...data, experience: next });
                      }}
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* EDUCATION & CERTS */}
          {activeTab === "education" ? (
            <div className="surface-card space-y-6 rounded-2xl p-6">
              <h2 className="font-display text-xl font-semibold">Education, Certifications &amp; Achievements</h2>
              <div className="flex flex-wrap gap-6 text-xs">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={data.settings.showCertificationsSection}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: { ...data.settings, showCertificationsSection: e.target.checked },
                      })
                    }
                  />
                  Show Certifications section publicly (only when entries exist)
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={data.settings.showAchievementsSection}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: { ...data.settings, showAchievementsSection: e.target.checked },
                      })
                    }
                  />
                  Show Verified Achievements counters publicly
                </label>
              </div>

              <div className="space-y-3">
                {data.education.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="grid gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:grid-cols-2"
                  >
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => {
                        const next = [...data.education];
                        next[idx] = { ...edu, degree: e.target.value };
                        setData({ ...data, education: next });
                      }}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => {
                        const next = [...data.education];
                        next[idx] = { ...edu, institution: e.target.value };
                        setData({ ...data, education: next });
                      }}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* INQUIRIES INBOX */}
          {activeTab === "inquiries" ? (
            <div className="surface-card space-y-4 rounded-2xl p-6">
              <h2 className="font-display text-xl font-semibold">Contact Inquiries Inbox</h2>
              {data.inquiries.length === 0 ? (
                <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 text-center text-sm text-[var(--text-secondary)]">
                  No contact inquiries received yet. Submissions from the public contact form will appear here.
                </p>
              ) : (
                <div className="space-y-3">
                  {data.inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-base font-semibold">{inq.subject}</p>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {inq.name} ({inq.email}) {inq.company ? `· ${inq.company}` : ""} ·{" "}
                            <span className="text-[var(--accent-primary)]">{inq.opportunityType}</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <CustomSelect
                            className="w-32"
                            value={inq.status}
                            onChange={(val) => {
                              const status = val as typeof inq.status;
                              setData((prev) => ({
                                ...prev,
                                inquiries: prev.inquiries.map((item) =>
                                  item.id === inq.id ? { ...item, status } : item
                                ),
                              }));
                            }}
                            options={[
                              { value: "new", label: "New" },
                              { value: "read", label: "Read" },
                              { value: "replied", label: "Replied" },
                              { value: "archived", label: "Archived" },
                            ]}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setData((prev) => ({
                                ...prev,
                                inquiries: prev.inquiries.filter((item) => item.id !== inq.id),
                              }))
                            }
                            aria-label="Delete inquiry"
                            className="rounded-lg border border-rose-400/25 p-1.5 text-rose-300 hover:bg-rose-400/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-3 whitespace-pre-wrap text-sm text-[var(--text-secondary)]">
                        {inq.message}
                      </p>
                      <p className="mt-2 font-mono-tech text-[10px] text-[var(--text-muted)]">
                        Received {formatShortDate(inq.createdAt)} · Email forwarded:{" "}
                        {inq.emailDelivered ? "Yes" : "Inbox only"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : null}

          {/* SETTINGS & SEO */}
          {activeTab === "settings" ? (
            <div className="surface-card space-y-5 rounded-2xl p-6">
              <h2 className="font-display text-xl font-semibold">Website Settings &amp; SEO</h2>
              <div>
                <label className="mb-1 block text-xs text-[var(--text-secondary)]">Site Title</label>
                <input
                  type="text"
                  value={data.settings.siteTitle}
                  onChange={(e) =>
                    setData({
                      ...data,
                      settings: { ...data.settings, siteTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[var(--text-secondary)]">Meta Description</label>
                <textarea
                  rows={3}
                  value={data.settings.siteDescription}
                  onChange={(e) =>
                    setData({
                      ...data,
                      settings: { ...data.settings, siteDescription: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[var(--text-secondary)]">Default Theme</label>
                <CustomSelect
                  className="max-w-xs"
                  value={data.settings.defaultTheme}
                  onChange={(val) =>
                    setData({
                      ...data,
                      settings: {
                        ...data.settings,
                        defaultTheme: val as "dark" | "light",
                      },
                    })
                  }
                  options={[
                    { value: "dark", label: "Dark Mode (Default)" },
                    { value: "light", label: "Light Mode" },
                  ]}
                />
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

