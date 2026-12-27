"use client";

import {
  Bot,
  Braces,
  Bug,
  Clock,
  FileCheck2,
  ListChecks,
  RefreshCcw,
} from "lucide-react";
import {
  testingLabEmptyMessage,
  testingLabSlots,
  type TestingLabSlot,
} from "@/data/testingLab";

const iconMap: Record<
  TestingLabSlot["icon"],
  React.ComponentType<{ className?: string }>
> = {
  FileCheck2,
  Bug,
  ListChecks,
  Bot,
  Braces,
  RefreshCcw,
};

/**
 * Rounded dark island nested inside the light chapter — echoing Celer's
 * dark Pricing Island — with an honest empty state (0 fake test reports).
 */
export function TestingLab() {
  return (
    <section id="testing-lab" className="bg-[#f6f6f7] py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#09090d] p-6 text-white shadow-2xl sm:p-10">
          {/* Subtle top magenta/violet aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#ff3d9a]/16 blur-[100px]"
          />

          <div className="relative z-10">
            <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#ff3d9a] uppercase">
                  <Clock className="h-3.5 w-3.5" />
                  In Development · 0 Published Reports
                </p>
                <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
                  Testing Lab.{" "}
                  <span className="text-zinc-500">Ready for real work.</span>
                </h2>
                <p className="mt-2 max-w-xl text-sm text-zinc-400">
                  {testingLabEmptyMessage}
                </p>
              </div>
              <span className="w-fit rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-zinc-300">
                NO FAKE EXECUTION STATS
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {testingLabSlots.map((slot) => {
                const Icon = iconMap[slot.icon];
                return (
                  <div
                    key={slot.id}
                    className="flex flex-col rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-4 transition hover:border-[#ff3d9a]/45"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] text-[#ff3d9a]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="rounded-full border border-white/12 px-2 py-0.5 font-mono text-[9.5px] text-zinc-400">
                        {slot.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium text-white">
                      {slot.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {slot.description}
                    </p>
                    <span className="mt-auto pt-3 font-mono text-[10px] text-zinc-500">
                      Awaiting documented artifact
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
