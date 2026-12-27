"use client";

import { motion } from "framer-motion";
import { certifications } from "@/data/certifications";
import { projects } from "@/data/projects";
import { sqaJourneyTracks } from "@/data/sqaJourney";

const totalSqaTopics = sqaJourneyTracks.reduce(
  (sum, t) => sum + t.topics.length,
  0
);

const statRows = [
  {
    value: String(certifications.length),
    label: "Verified Credentials",
    detail:
      "26 from LinkedIn Licenses & Certifications plus 9 unique certificates uploaded via LinkedIn posts — deduplicated with real IDs and verification links.",
    graphic: "dots" as const,
  },
  {
    value: String(projects.length),
    label: "Curated GitHub Repos",
    detail:
      "Public projects from github.com/heysudhuu spanning Next.js, TypeScript, Python, Flask, OpenCV, PyTorch, Arduino, and ASP.NET Core Web API.",
    graphic: "bars" as const,
  },
  {
    value: String(totalSqaTopics),
    label: "SQA Learning Topics",
    detail:
      "9 Manual Testing and 10 Automation Testing milestones tracked honestly — all marked Learning until proven with hands-on artifacts.",
    graphic: "track" as const,
  },
  {
    value: "Top 3",
    label: "Future Tech 2024",
    detail:
      "Recognised at Chandigarh University's Project Exhibition for a human-controlled Army Military Robot featuring 360° surveillance and IR metal detection.",
    graphic: "curve" as const,
  },
];

function MicroGraphic({ type }: { type: (typeof statRows)[number]["graphic"] }) {
  if (type === "dots") {
    return (
      <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
        {Array.from({ length: 35 }, (_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full ${
              i === 0 ? "bg-[#ff3d9a] shadow-[0_0_8px_#ff3d9a]" : i < 9 ? "bg-cyan-400/75" : "bg-white/20"
            }`}
          />
        ))}
      </div>
    );
  }
  if (type === "bars") {
    const heights = [28, 42, 36, 54, 62, 48, 72, 86];
    return (
      <div className="flex h-16 items-end gap-2" aria-hidden="true">
        {heights.map((h, i) => (
          <span
            key={i}
            className={`w-3 rounded-t-sm ${
              i === heights.length - 1 ? "bg-[#ff3d9a]" : "bg-white/22"
            }`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    );
  }
  if (type === "track") {
    return (
      <div className="w-full max-w-[190px] space-y-2.5" aria-hidden="true">
        <div className="flex items-center justify-between font-mono text-[9.5px] text-zinc-500">
          <span>MANUAL (9)</span>
          <span className="text-cyan-400">LEARNING</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[48%] rounded-full bg-cyan-400" />
        </div>
        <div className="flex items-center justify-between font-mono text-[9.5px] text-zinc-500">
          <span>AUTO (10)</span>
          <span className="text-[#ff3d9a]">LEARNING</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[52%] rounded-full bg-[#ff3d9a]" />
        </div>
      </div>
    );
  }
  return (
    <svg
      viewBox="0 0 180 56"
      className="h-14 w-44"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 48 C 46 46, 78 38, 114 24 C 138 14, 158 10, 174 8"
        stroke="url(#stat-curve-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="174" cy="8" r="4" fill="#ff3d9a" />
      <defs>
        <linearGradient id="stat-curve-grad" x1="0" y1="0" x2="180" y2="0">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ff3d9a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function VerifiedStats() {
  return (
    <section className="bg-[#060608] py-14 text-white sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            Verified numbers.{" "}
            <span className="text-zinc-500">Nothing invented.</span>
          </h2>
          <p className="font-mono text-[10.5px] tracking-[0.18em] text-zinc-500 uppercase">
            Live data from src/data/
          </p>
        </div>

        <div className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d11]">
          {statRows.map((row, idx) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="grid items-center gap-5 px-6 py-6 md:grid-cols-12 md:px-8"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-4xl font-light tracking-tight text-white tabular-nums sm:text-5xl">
                  {row.value}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#ff3d9a] uppercase">
                  {row.label}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-zinc-400 md:col-span-6">
                {row.detail}
              </p>
              <div className="flex md:col-span-3 md:justify-end">
                <MicroGraphic type={row.graphic} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
