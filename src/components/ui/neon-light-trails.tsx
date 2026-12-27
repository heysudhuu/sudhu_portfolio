"use client";

import * as React from "react";

/**
 * Original lightweight HTML5 Canvas light-speed ribbon trails curving
 * symmetrically from bottom-left and bottom-right toward a vanishing point
 * behind the Hero command bar (cyan -> violet -> magenta -> warm amber).
 * Pauses off-screen via IntersectionObserver and renders statically under
 * prefers-reduced-motion.
 */
export function NeonLightTrails() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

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
    let inView = true;

    const strands = Array.from({ length: 34 }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const lane = Math.floor(i / 2) / 16; // 0..1
      const huePalette = [
        [34, 211, 238], // cyan
        [139, 92, 246], // violet
        [255, 61, 154], // hot magenta
        [251, 146, 60], // warm amber
      ];
      const color = huePalette[i % huePalette.length];
      return {
        side,
        lane,
        color,
        speed: 0.14 + (i % 7) * 0.032,
        offset: (i * 0.27) % 1,
        thickness: 0.8 + (i % 4) * 0.55,
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const tSec = time * 0.001;
      const vx = width * 0.5;
      const vy = height * 0.44;

      // Soft central warm-magenta vanishing bloom
      const bloom = ctx.createRadialGradient(vx, vy + 24, 12, vx, vy + 24, width * 0.42);
      bloom.addColorStop(0, "rgba(255, 61, 154, 0.18)");
      bloom.addColorStop(0.35, "rgba(139, 92, 246, 0.12)");
      bloom.addColorStop(0.68, "rgba(34, 211, 238, 0.05)");
      bloom.addColorStop(1, "rgba(6, 6, 8, 0)");
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < strands.length; i++) {
        const s = strands[i];
        const spread = 0.22 + s.lane * 0.92;
        const startX = vx + s.side * (width * spread * 0.72);
        const startY = height + 30;
        const ctrlX = vx + s.side * (width * (0.1 + s.lane * 0.34));
        const ctrlY = vy + height * (0.28 + s.lane * 0.14);
        const endX = vx + s.side * (20 + s.lane * 120);
        const endY = vy - 18 + s.lane * 48;

        const [r, g, b] = s.color;

        // Faint continuous guide ribbon
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.09 + (1 - s.lane) * 0.08})`;
        ctx.lineWidth = s.thickness;
        ctx.stroke();

        // Luminous traveling light pulse along the ribbon
        const prog = prefersReduced
          ? (0.25 + s.offset * 0.55) % 1
          : (s.offset + tSec * s.speed) % 1;
        const tailLen = 0.22;
        const steps = 10;

        for (let k = 0; k < steps; k++) {
          const u0 = prog - (tailLen * (k + 1)) / steps;
          const u1 = prog - (tailLen * k) / steps;
          if (u1 < 0 || u0 > 1) continue;
          const a = Math.max(0, u0);
          const c = Math.min(1, u1);
          const pt = (u: number) => ({
            x: (1 - u) * (1 - u) * startX + 2 * (1 - u) * u * ctrlX + u * u * endX,
            y: (1 - u) * (1 - u) * startY + 2 * (1 - u) * u * ctrlY + u * u * endY,
          });
          const p0 = pt(a);
          const p1 = pt(c);
          const fade = (1 - k / steps) * Math.sin(Math.min(1, Math.max(0, c)) * Math.PI);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(fade * 0.65).toFixed(3)})`;
          ctx.lineWidth = s.thickness * 1.4;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      ctx.globalCompositeOperation = "source-over";

      if (!prefersReduced && inView) {
        raf = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !prefersReduced) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced) draw(0);
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    resize();
    draw(0);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
