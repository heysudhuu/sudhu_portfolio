"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { profile } from "@/data/profile";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const celerNavLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "JOURNEY", href: "#sqa-journey" },
  { label: "SKILLS", href: "#skills" },
  { label: "CERTS", href: "#certifications" },
  { label: "CONTACT", href: "#contact" },
];

export function Navbar() {
  const [hidden, setHidden] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const lastYRef = React.useRef(0);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (menuOpen) {
        setHidden(false);
      } else if (y > 140 && y > lastYRef.current + 6) {
        setHidden(true);
      } else if (y < lastYRef.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "bg-[#060608]/55 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        {/* Left: 3 stacked neon bars + lowercase wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d9a]"
        >
          <span aria-hidden="true" className="flex flex-col gap-[3px]">
            <span className="h-[3px] w-4 rounded-full bg-cyan-400 transition group-hover:w-5" />
            <span className="h-[3px] w-5 rounded-full bg-violet-500" />
            <span className="h-[3px] w-3.5 rounded-full bg-[#ff3d9a] transition group-hover:w-5" />
          </span>
          <span className="text-base font-bold tracking-tight text-white">
            sudhu
          </span>
        </a>

        {/* Right desktop: 3 distinct Celer rounded-rect controls */}
        <div className="hidden items-center gap-2 lg:flex">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1 rounded-xl border border-white/12 bg-black/55 px-2 py-1.5 backdrop-blur-xl"
          >
            {celerNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-2.5 py-1 font-mono text-[10.5px] tracking-[0.14em] text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={profile.contact.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#f4f4f5] px-4 py-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#09090b] transition hover:bg-white"
          >
            RESUME
          </a>

          <a
            href="#contact"
            className="rounded-xl bg-[#ff3d9a] px-4 py-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#09090b] transition hover:bg-[#ff5cab]"
          >
            HIRE ME
          </a>
        </div>

        {/* Right mobile: dot-grid menu button + compact magenta CTA */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#contact"
            className="rounded-lg bg-[#ff3d9a] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#09090b]"
          >
            HIRE ME
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/65 text-white backdrop-blur-md"
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <span aria-hidden="true" className="grid grid-cols-2 gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff3d9a]" />
              </span>
            )}
          </button>
        </div>

        <ScrollProgress />
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-3 mt-1 overflow-hidden rounded-2xl border border-white/12 bg-[#0b0b0f]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {celerNavLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2.5 font-mono text-[11px] tracking-[0.14em] text-zinc-200 transition hover:border-[#ff3d9a]/50 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <a
                href={profile.contact.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#f4f4f5] px-3 py-2 text-center font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#09090b]"
              >
                RESUME
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-center font-mono text-[10.5px] tracking-[0.14em] text-zinc-200"
              >
                GITHUB ↗
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
