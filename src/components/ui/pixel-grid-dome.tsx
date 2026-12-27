"use client";

import * as React from "react";

/**
 * Ambient flickering radial magenta-violet pixel-grid dome rising behind
 * the Final CTA section (pure CSS grid — zero runtime JS loop).
 */
export function PixelGridDome() {
  const cols = 18;
  const rows = 8;

  const cells = React.useMemo(() => {
    const out: {
      key: string;
      opacity: number;
      delay: string;
      color: string;
    }[] = [];
    const cx = (cols - 1) / 2;
    const cy = rows - 0.5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dx = (c - cx) / (cols * 0.52);
        const dy = (r - cy) / (rows * 0.95);
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 1.05) {
          out.push({ key: `${r}-${c}`, opacity: 0, delay: "0s", color: "transparent" });
          continue;
        }
        const seed = ((r * 37 + c * 17) % 100) / 100;
        const opacity = Math.max(0.06, (1 - dist) * (0.28 + seed * 0.45));
        const color =
          seed > 0.65
            ? "#ff3d9a"
            : seed > 0.32
              ? "#8b5cf6"
              : "#22d3ee";
        out.push({
          key: `${r}-${c}`,
          opacity,
          delay: `${((r * 7 + c * 11) % 28) * 0.14}s`,
          color,
        });
      }
    }
    return out;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-4xl overflow-hidden px-4 opacity-70"
      style={{
        maskImage:
          "radial-gradient(ellipse 85% 95% at 50% 100%, black 20%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 95% at 50% 100%, black 20%, transparent 80%)",
      }}
    >
      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {cells.map((cell) =>
          cell.opacity === 0 ? (
            <div key={cell.key} className="aspect-square" />
          ) : (
            <div
              key={cell.key}
              className="animate-pixel-twinkle aspect-square rounded-[2px]"
              style={{
                backgroundColor: cell.color,
                opacity: cell.opacity,
                animationDelay: cell.delay,
              }}
            />
          )
        )}
      </div>
    </div>
  );
}
