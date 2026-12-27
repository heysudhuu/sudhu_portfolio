"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Eye,
  ShieldAlert,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { projects, type ProjectItem } from "@/data/projects";

const gradientFrames = [
  "from-[#1e1b4b] via-[#312e81] to-[#6d28d9]",
  "from-[#0f172a] via-[#134e4a] to-[#0891b2]",
  "from-[#3b0764] via-[#831843] to-[#db2777]",
  "from-[#1f2937] via-[#451a03] to-[#b45309]",
];

export function Projects() {
  const [showAll, setShowAll] = React.useState(false);
  const [selected, setSelected] = React.useState<ProjectItem | null>(null);

  const visibleProjects = React.useMemo(
    () => (showAll ? projects : projects.filter((p) => p.featured)),
    [showAll]
  );

  React.useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section
      id="projects"
      className="border-t border-zinc-200 bg-[#f6f6f7] py-16 text-[#09090b] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-[10.5px] tracking-[0.18em] text-[#db2777] uppercase">
              Selected Work
            </p>
            <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
              Real projects.{" "}
              <span className="text-zinc-500">From GitHub, nothing invented.</span>
            </h2>
          </div>
          <a
            href="https://github.com/heysudhuu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 font-mono text-xs text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition hover:text-[#db2777] hover:decoration-[#db2777]"
          >
            github.com/heysudhuu
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Grainy Gradient Showcase Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.04 }}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-xl"
            >
              {/* Colored grainy frame with minimal floating preview card */}
              <div
                className={`relative overflow-hidden bg-linear-to-br p-5 sm:p-6 ${
                  gradientFrames[idx % gradientFrames.length]
                }`}
              >
                <div
                  aria-hidden="true"
                  className="panel-grain pointer-events-none absolute inset-0 opacity-75"
                />
                <div className="relative z-10 rounded-xl border border-white/15 bg-black/45 p-4 text-white backdrop-blur-md">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-300 uppercase">
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-300">
                      {project.period || "GitHub"}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-200/90">
                    {project.tagline}
                  </p>
                </div>
              </div>

              {/* Clean white body */}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm leading-relaxed text-zinc-600">
                  {project.description}
                </p>

                <ul className="mt-3.5 space-y-1 text-xs text-zinc-700">
                  {project.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff3d9a]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10.5px] text-zinc-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4">
                  <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-3.5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#09090b] px-3 py-1.5 font-mono text-[10.5px] font-medium text-white transition hover:bg-[#db2777]"
                      >
                        LIVE
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : null}
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 font-mono text-[10.5px] font-medium text-zinc-800 transition hover:border-zinc-900"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        REPO
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="ml-auto inline-flex items-center gap-1 rounded-lg border border-pink-200 bg-pink-50 px-3 py-1.5 font-mono text-[10.5px] font-semibold text-pink-700 transition hover:border-pink-400"
                    >
                      <Eye className="h-3 w-3" />
                      QA LENS
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-[#09090b]"
          >
            {showAll ? (
              <>
                SHOW FEATURED ONLY
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                VIEW ALL {projects.length} GITHUB PROJECTS
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* QA Lens Modal */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 text-[#09090b] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[#db2777] uppercase">
                QA Perspective · Flows Worth Testing
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 text-2xl font-semibold text-zinc-950"
              >
                {selected.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-600">{selected.description}</p>

              <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  These are testing considerations for this app—not completed
                  test execution reports.
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {selected.qaPerspectives.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-200 pt-4">
                {selected.liveUrl ? (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#09090b] px-3.5 py-2 font-mono text-xs text-white"
                  >
                    LIVE SITE
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {selected.githubUrl ? (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2 font-mono text-xs text-zinc-800"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    REPOSITORY
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
