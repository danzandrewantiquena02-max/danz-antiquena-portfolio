"use client";

import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  AlertCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { ProfileData } from "@/types/portfolio";
import {
  BentoCard,
  CopyEmailButton,
  Reveal,
  SectionHeader,
} from "@/components/ui/motion-primitives";
import { CustomSelect } from "@/components/ui/custom-select";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().max(120).optional(),
  opportunityType: z.string().min(2, "Please select an opportunity type."),
  subject: z.string().min(3, "Please enter a brief subject."),
  message: z.string().min(15, "Please provide a few details (at least 15 characters)."),
  website: z.string().max(0).optional(), // Honeypot field
});

type ContactFormValues = z.infer<typeof contactSchema>;

const OPPORTUNITY_TYPES = [
  "Full-Time Role (Remote / Hybrid)",
  "Freelance / Contract Project",
  "Government / GIS Software Consultation",
  "Technical Collaboration",
  "General Inquiry",
];

export function ContactSection({ profile }: { profile: ProfileData }) {
  const [serverFeedback, setServerFeedback] = useState<{
    type: "success" | "error";
    message: string;
    note?: string;
  } | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      opportunityType: OPPORTUNITY_TYPES[0],
      company: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerFeedback(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerFeedback({
          type: "error",
          message: data.error || "Unable to submit your message right now.",
        });
        return;
      }
      setServerFeedback({
        type: "success",
        message: data.message,
        note: data.deliveryNote,
      });
      reset({
        name: "",
        email: "",
        company: "",
        opportunityType: OPPORTUNITY_TYPES[0],
        subject: "",
        message: "",
        website: "",
      });
    } catch {
      setServerFeedback({
        type: "error",
        message: "Network error while sending your message. Please try emailing directly.",
      });
    }
  };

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

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <Reveal className="lg:col-span-5">
            <BentoCard className="flex h-full flex-col justify-between">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                  Direct Channels
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Open for conversations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Reach out directly via email or send an inquiry through the form. All inquiries are logged securely in my portfolio dashboard.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex min-w-0 items-center gap-3 hover:opacity-90"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          Email
                        </p>
                        <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                          {profile.email}
                        </p>
                      </div>
                    </a>
                    <CopyEmailButton email={profile.email} />
                  </div>

                  {profile.githubUrl ? (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 transition-colors hover:border-[var(--accent-primary)]"
                    >
                      <GithubIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          GitHub
                        </p>
                        <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                          @{profile.githubUsername}
                        </p>
                      </div>
                    </a>
                  ) : null}

                  {profile.linkedinUrl ? (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 transition-colors hover:border-[var(--accent-primary)]"
                    >
                      <LinkedinIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          LinkedIn
                        </p>
                        <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                          Connect on LinkedIn
                        </p>
                      </div>
                    </a>
                  ) : null}

                  <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                    <MapPin className="h-4 w-4 text-[var(--accent-teal)]" />
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        Location
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Preferred Arrangements
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {profile.workArrangements.map((arr) => (
                    <span
                      key={arr}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {arr}
                    </span>
                  ))}
                </div>
              </div>
            </BentoCard>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <BentoCard className="overflow-visible">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                {/* Honeypot anti-spam */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  {...register("website")}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Jane Rivera"
                      {...register("name")}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                    {errors.name ? (
                      <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="jane@company.com"
                      {...register("email")}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                    {errors.email ? (
                      <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      placeholder="Optional"
                      {...register("company")}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-opportunity"
                      className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Opportunity Type *
                    </label>
                    <Controller
                      name="opportunityType"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          id="contact-opportunity"
                          value={field.value}
                          onChange={field.onChange}
                          options={OPPORTUNITY_TYPES}
                        />
                      )}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Full-Stack Developer opportunity / Project inquiry"
                    {...register("subject")}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.subject ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about the role, project scope, timeline, or how we can collaborate..."
                    {...register("message")}
                    className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>
                  ) : null}
                </div>

                {serverFeedback ? (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                      serverFeedback.type === "success"
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                        : "border-rose-400/30 bg-rose-400/10 text-rose-200"
                    }`}
                  >
                    {serverFeedback.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div>
                      <p className="font-medium">{serverFeedback.message}</p>
                      {serverFeedback.note ? (
                        <p className="mt-1 text-xs opacity-85">{serverFeedback.note}</p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-slate-950 transition-all hover:brightness-110 disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </BentoCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
