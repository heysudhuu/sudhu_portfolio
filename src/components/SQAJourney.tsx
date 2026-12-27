"use client";

import * as React from "react";
import { CheckCircle2, Hammer, Sparkles } from "lucide-react";
import { sqaJourneyTracks, type JourneyStatus } from "@/data/sqaJourney";

const statusMeta: Record<
  JourneyStatus,
  {
    label: string;
    className: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  learning: {
    label: "Learning",
    className: "border-[#ff3d9a]/35 bg-[#ff3d9a]/12 text-[#ff8ac2]",
    icon: Sparkles,
  },
  practicing: {
    label: "Practicing",
    className: "border-amber-400/35 bg-amber-500/12 text-amber-300",
    icon: Hammer,
  },
  completed: {
    label: "Completed",
    className: "border-emerald-400/35 bg-emerald-500/12 text-emerald-300",
    icon: CheckCircle2,
  },
};

const filterOptions: ("all" | JourneyStatus)[] = [
  "all",
  "learning",
  "practicing",
  "completed",
];

export function SQAJourney() {
  const [filter, setFilter] = React.useState<"all" | JourneyStatus>("all");

  const allTopics = React.useMemo(
    () => sqaJourneyTracks.flatMap((t) => t.topics),
    []
  );
  const counts = React.useMemo(
    () => ({
      learning: allTopics.filter((t) => t.status === "learning").length,
      practicing: allTopics.filter((t) => t.status === "practicing").length,
      completed: allTopics.filter((t) => t.status === "completed").length,
    }),
    [allTopics]
  );

  return (
    <section
      id="sqa-journey"
      className="border-t border-white/8 bg-[#060608] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-[10.5px] tracking-[0.18em] text-[#ff3d9a] uppercase">
              Editable Roadmap · Manual + Automation
            </p>
            <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
              My SQA Journey.{" "}
              <span className="text-zinc-500">Tracked honestly.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterOptions.map((opt) => {
              const active = filter === opt;
              const label =
                opt === "all"
                  ? `ALL (${allTopics.length})`
                  : `${statusMeta[opt].label.toUpperCase()} (${counts[opt]})`;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFilter(opt)}
                  className={`rounded-lg border px-2.5 py-1.5 font-mono text-[10px] tracking-wider transition ${
                    active
                      ? "border-[#ff3d9a]/60 bg-[#ff3d9a]/15 text-white"
                      : "border-white/12 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {sqaJourneyTracks.map((track) => {
            const visibleTopics =
              filter === "all"
                ? track.topics
                : track.topics.filter((t) => t.status === filter);

            return (
              <div
                key={track.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11]"
              >
                <div className="border-b border-white/10 px-5 py-4">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-cyan-400 uppercase">
                    {track.code}
                  </span>
                  <h3 className="mt-0.5 text-lg font-medium text-white">
                    {track.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {track.description}
                  </p>
                </div>

                {visibleTopics.length === 0 ? (
                  <p className="px-5 py-8 text-center font-mono text-xs text-zinc-500">
                    No topics marked &quot;{filter}&quot; yet — progress updates
                    only after hands-on work.
                  </p>
                ) : (
                  <ol className="divide-y divide-white/[0.06]">
                    {visibleTopics.map((topic, idx) => {
                      const meta = statusMeta[topic.status];
                      const StatusIcon = meta.icon;
                      return (
                        <li
                          key={topic.id}
                          className="flex items-start justify-between gap-3 px-5 py-2.5 transition hover:bg-white/[0.025]"
                        >
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-zinc-100">
                              <span className="mr-2 font-mono text-[10px] text-zinc-600">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              {topic.title}
                            </p>
                            <p className="mt-0.5 pl-6 text-[11px] text-zinc-400">
                              {topic.note}
                            </p>
                          </div>
                          <span
                            className={`mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9.5px] ${meta.className}`}
                          >
                            <StatusIcon className="h-2.5 w-2.5" />
                            {meta.label}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
