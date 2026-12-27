"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { PixelGridDome } from "@/components/ui/pixel-grid-dome";

export function FinalCta() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [sentNotice, setSentNotice] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Recruiter"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#060608] pt-16 pb-20 text-white sm:pt-20 sm:pb-24"
    >
      <PixelGridDome />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="mb-3 font-mono text-[10.5px] tracking-[0.2em] text-[#ff3d9a] uppercase">
          Let&apos;s Connect
        </p>
        <h2 className="text-4xl font-light tracking-[-0.03em] text-white sm:text-6xl">
          Ready to Build{" "}
          <span className="font-editorial celer-accent-word font-normal">
            Quality?
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {profile.contact.description}
        </p>

        {/* Dual Primary CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.contact.email}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#ff3d9a] px-5 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#09090b] transition hover:bg-[#ff5cab]"
          >
            EMAIL ME
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#f4f4f5] px-5 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#09090b] transition hover:bg-white"
          >
            LINKEDIN →
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/55 px-4 py-3 font-mono text-xs text-zinc-200 backdrop-blur-md transition hover:border-white/30"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
                {profile.contact.email}
              </>
            )}
          </button>
        </div>

        {/* Compact honest mailto form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-9 max-w-2xl rounded-2xl border border-white/12 bg-[#0b0b10]/85 p-5 text-left shadow-2xl backdrop-blur-xl"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block font-mono text-[10px] tracking-wider text-zinc-400 uppercase"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-white/12 bg-black/55 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#ff3d9a]/60 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block font-mono text-[10px] tracking-wider text-zinc-400 uppercase"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-white/12 bg-black/55 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#ff3d9a]/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-3">
            <label
              htmlFor="contact-message"
              className="mb-1 block font-mono text-[10px] tracking-wider text-zinc-400 uppercase"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="contact-message"
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share an SQA opportunity, collaboration, or feedback..."
              className="w-full resize-none rounded-lg border border-white/12 bg-black/55 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#ff3d9a]/60 focus:outline-none"
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
              <Mail className="h-3 w-3 text-[#ff3d9a]" />
              Uses mailto: fallback (no fake backend)
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff3d9a] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#09090b] transition hover:bg-[#ff5cab]"
            >
              <Send className="h-3 w-3" />
              SEND DRAFT
            </button>
          </div>

          {sentNotice ? (
            <p className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
              Email draft prepared for <strong>{profile.contact.email}</strong>.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
