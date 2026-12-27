"use client";

import { Building2, Calendar, Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="border-t border-zinc-200 bg-[#f6f6f7] py-14 text-[#09090b] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 font-mono text-[10.5px] tracking-[0.18em] text-[#db2777] uppercase">
          Recognition
        </p>
        <h2 className="mb-7 text-3xl font-light tracking-tight sm:text-4xl">
          Achievements.{" "}
          <span className="text-zinc-500">Hands-on engineering build.</span>
        </h2>

        {achievements.map((item) => (
          <article
            key={item.id}
            className="grid gap-6 rounded-3xl border border-zinc-200 bg-white p-6 md:grid-cols-12 md:items-center sm:p-8"
          >
            <div className="md:col-span-7">
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 font-mono text-[10.5px] font-semibold text-amber-800">
                  <Trophy className="h-3.5 w-3.5" />
                  Top 3 Finalist
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500">
                  <Building2 className="h-3.5 w-3.5" />
                  {item.institution}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500">
                  <Calendar className="h-3.5 w-3.5" />
                  {item.year}
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-zinc-950">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#db2777]">
                {item.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {item.description}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 md:col-span-5">
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                Army Military Robot Highlights
              </p>
              <ul className="space-y-2 text-xs text-zinc-800">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff3d9a]"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
