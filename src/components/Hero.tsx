"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Code2,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { NeonLightTrails } from "@/components/ui/neon-light-trails";

const marqueeTools = [
  "PYTHON",
  "SQL & MYSQL",
  "MANUAL TESTING",
  "SDLC & STLC",
  "NEXT.JS",
  "TYPESCRIPT",
  "SUPABASE",
  "POSTGRESQL",
  "NETWORK SECURITY",
  "SELENIUM · LEARNING",
  "PYTEST · LEARNING",
  "GIT & GITHUB",
];

const quickChips = [
  {
    label: "PREVU",
    query: "prevu",
    icon: Code2,
  },
  {
    label: "SQA Roadmap",
    query: "sqa",
    icon: Compass,
  },
  {
    label: "35 Certs",
    query: "certs",
    icon: Award,
  },
  {
    label: "Cybersecurity",
    query: "cybersecurity",
    icon: ShieldCheck,
  },
];

interface QueryResult {
  label: string;
  detail: string;
  href: string;
}

function resolveQuery(input: string): QueryResult {
  const q = input.trim().toLowerCase();
  if (!q) {
    return {
      label: "Explore Projects",
      detail: "8 curated GitHub repos including PREVU, PhishGuard-AI, SHIELD & Cricket AI Analyzer.",
      href: "#projects",
    };
  }
  if (q.includes("prevu") || q.includes("project") || q.includes("shield") || q.includes("phish") || q.includes("cricket") || q.includes("github")) {
    return {
      label: "Featured Projects",
      detail: "Real GitHub repositories from github.com/heysudhuu with live demos & QA Lens notes.",
      href: "#projects",
    };
  }
  if (q.includes("sqa") || q.includes("manual") || q.includes("auto") || q.includes("selenium") || q.includes("pytest") || q.includes("journey") || q.includes("roadmap")) {
    return {
      label: "SQA Learning Roadmap",
      detail: "19 honest topics across Manual Testing & Automation Testing (all editable).",
      href: "#sqa-journey",
    };
  }
  if (q.includes("test") || q.includes("lab") || q.includes("bug") || q.includes("report")) {
    return {
      label: "Testing Lab",
      detail: "6 planned QA artifact slots (currently in development — 0 fake reports).",
      href: "#testing-lab",
    };
  }
  if (q.includes("cert") || q.includes("isea") || q.includes("sql") || q.includes("coursera") || q.includes("linkedin")) {
    return {
      label: "35 Verified Certifications",
      detail: "Merged from LinkedIn Certifications (26) + uploaded certificate posts (9 unique).",
      href: "#certifications",
    };
  }
  if (q.includes("cyber") || q.includes("security") || q.includes("network") || q.includes("kali") || q.includes("skill")) {
    return {
      label: "Skills & Security Basics",
      detail: "Python, SQL, Web Dev, Tools, and foundational Cybersecurity & Networking.",
      href: "#skills",
    };
  }
  if (q.includes("cgpa") || q.includes("about") || q.includes("cu") || q.includes("chandigarh") || q.includes("edu")) {
    return {
      label: "About Sudhanshu",
      detail: "B.E. CSE at Chandigarh University ('27) · 6.2 CGPA · Aspiring SQA Engineer.",
      href: "#about",
    };
  }
  if (q.includes("award") || q.includes("robot") || q.includes("future") || q.includes("achieve")) {
    return {
      label: "Top 3 — Future Tech 2024",
      detail: "Army Military Robot exhibition award at Chandigarh University.",
      href: "#achievements",
    };
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("mail")) {
    return {
      label: "Let's Connect",
      detail: "Email 23bcs14344@cuchd.in, LinkedIn, GitHub & HackerRank.",
      href: "#contact",
    };
  }
  return {
    label: "Search Certifications & Skills",
    detail: `Jumping to Verified Certifications to explore "${input.trim()}" and related topics.`,
    href: "#certifications",
  };
}

export function Hero() {
  const [query, setQuery] = React.useState("");
  const [lastResult, setLastResult] = React.useState<QueryResult | null>(null);

  const runQuery = (value?: string) => {
    const targetQuery = value ?? query;
    const res = resolveQuery(targetQuery);
    setLastResult(res);
    const el = document.querySelector(res.href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[min(96svh,840px)] flex-col justify-between overflow-hidden bg-[#060608] pt-24 pb-8 text-white"
    >
      {/* Signature neon light-speed ribbon trails */}
      <NeonLightTrails />

      {/* Bottom smooth fade to pitch black so trails never clash with Section 2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#060608] via-[#060608]/85 to-transparent"
      />

      {/* Centered Above-the-Fold Stack */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 text-center sm:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl font-light tracking-[-0.035em] text-white sm:text-7xl lg:text-[5.5rem] lg:leading-[1.02]"
        >
          Test with{" "}
          <span className="font-editorial celer-accent-word pr-1.5 font-normal">
            Clarity.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base"
        >
          Sudhanshu Yadav — B.E. CSE student at Chandigarh University (&apos;27,{" "}
          <span className="font-medium text-white tabular-nums">6.2 CGPA</span>) pursuing{" "}
          <span className="text-white">Software Quality Assurance</span> with
          Python, SQL, manual testing, and foundational cybersecurity.
        </motion.p>

        {/* Celer-inspired Interactive Command Bar */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={(e) => {
            e.preventDefault();
            runQuery();
          }}
          className="mt-8 flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-white/15 bg-black/70 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl transition focus-within:border-[#ff3d9a]/55"
        >
          <span className="shrink-0 border-r border-white/12 px-3 font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff3d9a]">
            QUERY
          </span>
          <input
            id="hero-query-input"
            name="hero-query-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask: PREVU, SQA, certs..."
            aria-label="Jump to any portfolio section"
            className="min-w-0 flex-1 bg-transparent px-1.5 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#ff3d9a] px-4 py-2.5 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#09090b] transition hover:bg-[#ff5cab]"
          >
            RUN
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </motion.form>

        {/* Instant feedback toast when a query runs */}
        <AnimatePresence>
          {lastResult ? (
            <motion.a
              key={lastResult.href + lastResult.label}
              href={lastResult.href}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2.5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-black/75 px-3.5 py-1 font-mono text-[10.5px] text-zinc-300 backdrop-blur-md transition hover:border-[#ff3d9a]/50"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff3d9a]" />
              <span className="shrink-0 text-white">Jumped to {lastResult.label}</span>
            </motion.a>
          ) : null}
        </AnimatePresence>

        {/* 4 Preset Quick Chips (2x2 on mobile, 4-across on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-5 grid w-full max-w-2xl grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center"
        >
          {quickChips.map((chip) => {
            const Icon = chip.icon;
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setQuery(chip.label);
                  runQuery(chip.query);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-black/55 px-3.5 py-2 text-xs font-medium text-zinc-200 backdrop-blur-md transition hover:border-[#ff3d9a]/50 hover:bg-white/[0.06] hover:text-white"
              >
                <Icon className="h-3.5 w-3.5 text-[#ff3d9a]" />
                {chip.label}
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom Monochrome Marquee over receding trails */}
      <div className="relative z-10 mt-10 w-full overflow-hidden border-t border-white/[0.07] pt-5">
        <div
          className="flex w-max animate-celer-marquee items-center gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.26em] text-zinc-500 uppercase"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          }}
        >
          {[...marqueeTools, ...marqueeTools].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-zinc-700" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
