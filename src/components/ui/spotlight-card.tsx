"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
}

/**
 * React Bits / 21st.dev inspired SpotlightCard.
 * Tracks cursor position with zero React re-renders (writes CSS vars directly
 * to the DOM node) for smooth 60fps edge and surface illumination.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(139, 92, 246, 0.16)",
  ...props
}: SpotlightCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    },
    []
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={
        {
          "--spot-color": spotlightColor,
        } as React.CSSProperties
      }
      className={cn(
        "spotlight-card glass-card glass-card-hover relative overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
