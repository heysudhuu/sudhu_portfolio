"use client";

import { BookOpen, Code2, Globe, ShieldCheck, Wrench } from "lucide-react";
import { coreSkillGroups, sqaLearningGroups } from "@/data/skills";

const groupIcons = [Code2, Globe, Wrench, ShieldCheck];

export function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#f6f6f7] py-16 text-[#09090b] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 font-mono text-[10.5px] tracking-[0.18em] text-[#db2777] uppercase">
            Technical Stack
          </p>
          <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
            Foundations first.{" "}
            <span className="text-zinc-500">Testing skills clearly separated.</span>
          </h2>
        </div>

        {/* Swiss hairline 2x2 grid */}
        <div className="grid overflow-hidden rounded-2xl border border-zinc-200 bg-white md:grid-cols-2">
          {coreSkillGroups.map((group, idx) => {
            const Icon = groupIcons[idx % groupIcons.length];
            return (
              <div
                key={group.title}
                className={`border-zinc-200 p-5 sm:p-6 ${
                  idx % 2 === 0 ? "md:border-r" : ""
                } ${idx < 2 ? "border-b" : idx === 2 ? "border-b md:border-b-0" : ""}`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-[#db2777]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-900">
                      {group.title}
                    </h3>
                    <p className="text-[11px] text-zinc-500">{group.subtitle}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clearly separated SQA Learning Focus */}
        <div className="mt-5 rounded-2xl border border-dashed border-pink-300 bg-pink-50/55 p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#db2777] shadow-sm">
                <BookOpen className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-zinc-950 sm:text-base">
                  Software Testing — Current Learning Focus
                </h3>
                <p className="text-xs text-zinc-600">
                  Listed strictly as learning topics until backed by practical
                  testing artifacts.
                </p>
              </div>
            </div>
            <span className="rounded-full border border-pink-300 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-pink-700">
              CURRENTLY LEARNING
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {sqaLearningGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-zinc-200 bg-white p-4"
              >
                <p className="mb-1 text-sm font-semibold text-zinc-900">
                  {group.title}
                </p>
                <p className="mb-3 text-[11px] text-zinc-500">{group.subtitle}</p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-pink-200 bg-pink-50/70 px-2.5 py-1 text-xs text-zinc-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
