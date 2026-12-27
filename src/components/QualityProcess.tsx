"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { qualityProcessSteps } from "@/data/process";

/**
 * Celer-inspired staggered diagonal workflow (01 -> 04) with scroll-drawn
 * vertical connector and summary bar that flips from dark to crisp off-white.
 */
export function QualityProcess() {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const summaryFlip = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#060608] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl"
        >
          <p className="mb-3 font-mono text-[10.5px] tracking-[0.2em] text-zinc-500 uppercase">
            How I Approach Quality
          </p>
          <h2 className="text-3xl font-light tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
            Reliable software starts with{" "}
            <span className="text-[#ff3d9a]">structured curiosity</span>,{" "}
            clear <span className="text-zinc-400">test thinking, and</span>{" "}
            <span className="text-[#ff3d9a]">honest reporting.</span>
          </h2>
        </motion.div>

        {/* Staggered diagonal step cards */}
        <div className="relative mt-10">
          {/* Vertical scroll-drawn hairline on mobile/tablet */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-white/10 lg:hidden"
          >
            <motion.div
              style={{ scaleY: lineScale }}
              className="h-full w-full origin-top bg-gradient-to-b from-cyan-400 via-violet-500 to-[#ff3d9a]"
            />
          </div>

          <div className="grid gap-4 pl-10 lg:grid-cols-4 lg:gap-4 lg:pl-0">
            {qualityProcessSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="relative"
                style={{
                  marginTop: idx > 0 ? undefined : 0,
                }}
              >
                <div
                  className={`rounded-2xl border border-white/10 bg-[#0e0e12] p-5 transition hover:border-[#ff3d9a]/40 ${
                    idx === 1
                      ? "lg:mt-8"
                      : idx === 2
                        ? "lg:mt-16"
                        : idx === 3
                          ? "lg:mt-24"
                          : ""
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#ff3d9a]">
                      {item.step}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="text-base font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {item.summary}
                  </p>
                  <div className="mt-4 rounded-lg border border-white/[0.06] bg-black/55 px-2.5 py-2 font-mono text-[10px] text-zinc-300">
                    {item.log}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary Bar flipping from dark to crisp off-white */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/12">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0e0e12] px-5 py-4 font-mono text-xs text-zinc-300">
            <span>
              <span className="text-[#ff3d9a]">DIRECTION</span> · Manual +
              Automation Testing
            </span>
            <span className="text-zinc-500">
              Honest learning stage · Zero fake execution stats
            </span>
          </div>
          <motion.div
            aria-hidden="true"
            style={{ opacity: summaryFlip }}
            className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-between gap-3 bg-[#f6f6f7] px-5 py-4 font-mono text-xs font-medium text-[#09090b]"
          >
            <span>
              <span className="text-[#db2777]">DIRECTION</span> · Manual +
              Automation Testing
            </span>
            <span className="text-zinc-600">
              Honest learning stage · Zero fake execution stats
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
