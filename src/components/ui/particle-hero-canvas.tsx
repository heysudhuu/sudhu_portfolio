"use client";

import * as React from "react";
import { useTheme } from "next-themes";

interface Particle {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  tint: "neutral" | "violet" | "cyan";
}

/**
 * Lightweight, pointer-reactive stipple constellation canvas inspired by
 * minimalist dark editorial hero layouts. Renders an organic, precision-grid
 * shield/prism cloud of fine dots with zero external dependencies.
 */
export function ParticleHeroCanvas({ className = "" }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = React.useRef(true);

  React.useEffect(() => {
    isDarkRef.current = resolvedTheme !== "light";
  }, [resolvedTheme]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    // Deterministic pseudo-random helper for crisp repeatable formation.
    const makeRand = (seed: number) => {
      let a = seed >>> 0;
      return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    };

    const buildParticles = () => {
      const rand = makeRand(2314344);
      const count = width < 640 ? 620 : 1280;
      const cx = width / 2;
      const cy = height * 0.44;
      const rx = Math.min(width * 0.34, 340);
      const ry = Math.min(height * 0.44, 310);

      const next: Particle[] = [];

      // Layer 1: Sculpted organic silhouette / orbital shield-form stipple
      for (let i = 0; i < count; i++) {
        const theta = rand() * Math.PI * 2;
        // Favor the rim/ridge slightly for that luminous editorial contour look
        const radial = Math.pow(rand(), 0.56);
        const ridge =
          1 +
          0.14 * Math.sin(theta * 3 + 0.4) +
          0.08 * Math.cos(theta * 5 - 0.8) -
          0.08 * Math.sin(theta * 2);
        const jitterX = (rand() - 0.5) * 14;
        const jitterY = (rand() - 0.5) * 14;

        // Taper subtly toward bottom like a floating bust/prism
        const rawY = Math.sin(theta) * radial * ry * ridge;
        const taper = rawY > 0 ? 1 - (rawY / (ry * 1.4)) * 0.32 : 1;
        const x = cx + Math.cos(theta) * radial * rx * ridge * taper + jitterX;
        const y = cy + rawY + jitterY;

        const isEdge = radial > 0.78;
        const isCrest = Math.sin(theta) < -0.25 && isEdge;
        const tint: Particle["tint"] =
          isCrest && rand() > 0.45
            ? "cyan"
            : isEdge && rand() > 0.42
              ? "violet"
              : "neutral";

        next.push({
          bx: x,
          by: y,
          x,
          y,
          vx: 0,
          vy: 0,
          size: isEdge ? 0.9 + rand() * 1.25 : 0.65 + rand() * 0.95,
          alpha: isEdge ? 0.38 + rand() * 0.48 : 0.14 + rand() * 0.3,
          phase: rand() * Math.PI * 2,
          tint,
        });
      }

      // Layer 2: Crisp glowing visor/horizon arc across the upper-center focal band
      const arcCount = width < 640 ? 90 : 180;
      for (let i = 0; i < arcCount; i++) {
        const t = i / (arcCount - 1) - 0.5;
        const x = cx + t * rx * 1.15 + (rand() - 0.5) * 10;
        const y = cy - ry * 0.22 + Math.pow(t * 2, 2) * 18 + (rand() - 0.5) * 9;
        next.push({
          bx: x,
          by: y,
          x,
          y,
          vx: 0,
          vy: 0,
          size: 0.95 + rand() * 1.15,
          alpha: 0.45 + rand() * 0.45,
          phase: rand() * Math.PI * 2,
          tint: i % 2 === 0 ? "cyan" : "violet",
        });
      }

      particles = next;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkRef.current;
      const t = time * 0.0007;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReduced) {
          const driftX = Math.sin(t + p.phase) * 3.5;
          const driftY = Math.cos(t * 0.85 + p.phase * 1.3) * 3.5;
          const tx = p.bx + driftX;
          const ty = p.by + driftY;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 120;
            if (distSq < radius * radius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 2.4;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx += (tx - p.x) * 0.035;
          p.vy += (ty - p.y) * 0.035;
          p.vx *= 0.84;
          p.vy *= 0.84;
          p.x += p.vx;
          p.y += p.vy;
        }

        const shimmer = 0.82 + 0.18 * Math.sin(t * 2 + p.phase);
        const a = Math.min(1, p.alpha * shimmer * (dark ? 1 : 0.72));

        if (p.tint === "cyan") {
          ctx.fillStyle = dark
            ? `rgba(34, 211, 238, ${a})`
            : `rgba(14, 116, 144, ${a})`;
        } else if (p.tint === "violet") {
          ctx.fillStyle = dark
            ? `rgba(167, 139, 250, ${a})`
            : `rgba(109, 40, 217, ${a})`;
        } else {
          ctx.fillStyle = dark
            ? `rgba(244, 244, 245, ${a * 0.72})`
            : `rgba(24, 24, 27, ${a * 0.42})`;
        }

        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    draw(0);

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced) draw(0);
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
