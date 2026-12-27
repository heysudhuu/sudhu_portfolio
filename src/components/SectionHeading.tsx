"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  slate: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  slate,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="mb-7 max-w-2xl"
    >
      <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-2.5 py-0.5 font-mono text-[10.5px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--rough)]" />
        {slate}
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
