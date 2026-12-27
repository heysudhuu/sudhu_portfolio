"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function Contact() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [sentNotice, setSentNotice] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked.
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          slate="Sc. 09 — Contact"
          title={profile.contact.heading}
          description={profile.contact.description}
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-3 lg:col-span-5"
          >
            <SpotlightCard className="rounded-xl p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/12 text-violet-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-[var(--text-subtle)] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="text-sm font-medium text-[var(--text)] hover:text-violet-400"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] transition hover:border-violet-500/40 hover:text-[var(--text)]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-xl p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/12 text-violet-400">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[var(--text-subtle)] uppercase">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[var(--text)]">
                    {profile.contact.location}
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-violet-500"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Me
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--text)] transition hover:border-violet-500/45"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--text)] transition hover:border-violet-500/45"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={profile.contact.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--text)] transition hover:border-violet-500/45"
              >
                <Code2 className="h-3.5 w-3.5" />
                HackerRank
              </a>
            </div>
          </motion.div>

          {/* Honest mailto-backed form */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card space-y-3.5 rounded-2xl p-5 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] text-[var(--text-subtle)] uppercase"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/70 px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-violet-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] text-[var(--text-subtle)] uppercase"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/70 px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-violet-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] text-[var(--text-subtle)] uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about an SQA opportunity, project collaboration, or feedback..."
                className="w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/70 px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-violet-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[var(--text-subtle)]">
                Uses your default email client (<code className="font-mono">mailto:</code> fallback — no fake backend).
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Send className="h-3.5 w-3.5" />
                Open Email Draft
              </button>
            </div>

            {sentNotice ? (
              <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-500 dark:text-emerald-300">
                Your email draft has been prepared for{" "}
                <strong>{profile.contact.email}</strong>.
              </p>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
