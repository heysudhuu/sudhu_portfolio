"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Linear / 21st.dev inspired hairline scroll progress indicator pinned cleanly
 * along the bottom edge of the sticky Navbar.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-[#ff3d9a] opacity-90"
    />
  );
}
