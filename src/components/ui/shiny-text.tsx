"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * React Bits inspired ShinyText shimmer label.
 * Automatically disables motion when prefers-reduced-motion is enabled.
 */
export function ShinyText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cn("shiny-text", className)}>{children}</span>;
}
