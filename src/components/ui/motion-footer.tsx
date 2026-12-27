"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STYLES = `
.cinematic-footer-wrapper {
  font-family: var(--font-geist-sans), "Plus Jakarta Sans", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;

  --pill-bg-1: color-mix(in oklch, var(--foreground) 4%, transparent);
  --pill-bg-2: color-mix(in oklch, var(--foreground) 1.5%, transparent);
  --pill-shadow: color-mix(in oklch, var(--background) 50%, transparent);
  --pill-highlight: color-mix(in oklch, var(--foreground) 10%, transparent);
  --pill-inset-shadow: color-mix(in oklch, var(--background) 75%, transparent);
  --pill-border: color-mix(in oklch, var(--foreground) 10%, transparent);

  --pill-bg-1-hover: color-mix(in oklch, var(--foreground) 9%, transparent);
  --pill-bg-2-hover: color-mix(in oklch, var(--foreground) 3%, transparent);
  --pill-border-hover: color-mix(in oklch, var(--primary) 45%, transparent);
  --pill-shadow-hover: color-mix(in oklch, var(--primary) 22%, transparent);
  --pill-highlight-hover: color-mix(in oklch, var(--foreground) 20%, transparent);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.65; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px color-mix(in oklch, var(--destructive) 45%, transparent)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px color-mix(in oklch, var(--destructive) 80%, transparent)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

.footer-bg-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, color-mix(in oklch, var(--foreground) 4%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 4%, transparent) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%,
    color-mix(in oklch, var(--primary) 18%, transparent) 0%,
    color-mix(in oklch, var(--secondary) 14%, transparent) 42%,
    transparent 70%
  );
}

.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow:
    0 10px 30px -10px var(--pill-shadow),
    inset 0 1px 1px var(--pill-highlight),
    inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow:
    0 20px 40px -10px var(--pill-shadow-hover),
    inset 0 1px 1px var(--pill-highlight-hover);
  color: var(--foreground);
}

.footer-giant-bg-text {
  font-size: clamp(4.5rem, 19vw, 19rem);
  line-height: 0.8;
  font-weight: 900;
  letter-spacing: -0.055em;
  color: transparent;
  background: linear-gradient(180deg, color-mix(in oklch, var(--foreground) 11%, transparent) 0%, transparent 72%);
  -webkit-background-clip: text;
  background-clip: text;
}

.footer-text-glow {
  background: linear-gradient(180deg, var(--foreground) 0%, color-mix(in oklch, var(--foreground) 48%, transparent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 20px color-mix(in oklch, var(--primary) 18%, transparent));
}

@media (prefers-reduced-motion: reduce) {
  .animate-footer-breathe,
  .animate-footer-scroll-marquee,
  .animate-footer-heartbeat {
    animation: none;
  }
}
`;

export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

export const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const element = localRef.current;
      if (!element || prefersReduced) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: Event) => {
          const me = e as MouseEvent;
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = me.clientX - rect.left - h;
          const y = me.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.35,
            y: y * 0.35,
            rotationX: -y * 0.12,
            rotationY: x * 0.12,
            scale: 1.04,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement | null) => {
          localRef.current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) {
            (forwardedRef as React.MutableRefObject<HTMLElement | null>).current = node;
          }
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

export interface FooterAction {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  icon?: React.ReactNode;
}

export interface CinematicFooterProps {
  brandWatermark?: string;
  heading?: string;
  marqueeItems?: string[];
  primaryActions?: FooterAction[];
  secondaryActions?: FooterAction[];
  copyrightText?: string;
  craftedBy?: string;
  tagline?: string;
}

const DEFAULT_MARQUEE = [
  "Manual Testing",
  "Automation Testing",
  "Python & SQL",
  "SDLC & STLC",
  "Bug Reporting",
  "Quality First",
];

function MarqueeRow({ items }: { items: string[] }) {
  return (
    <div className="flex items-center space-x-10 px-5">
      {items.map((item, idx) => (
        <React.Fragment key={item}>
          <span>{item}</span>
          <span
            className={idx % 2 === 0 ? "text-violet-500/70" : "text-cyan-500/70"}
            aria-hidden="true"
          >
            ✦
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

export function CinematicFooter({
  brandWatermark = "SUDHU",
  heading = "Let's build quality.",
  marqueeItems = DEFAULT_MARQUEE,
  primaryActions = [],
  secondaryActions = [],
  copyrightText = "© 2026 Sudhanshu Yadav. All rights reserved.",
  craftedBy = "Sudhanshu Yadav",
  tagline,
}: CinematicFooterProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.86, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 55%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* Curtain Reveal Wrapper */}
      <div
        ref={wrapperRef}
        className="relative h-[68svh] min-h-[460px] max-h-[620px] w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer className="cinematic-footer-wrapper fixed bottom-0 left-0 flex h-[68svh] max-h-[620px] min-h-[460px] w-full flex-col justify-between overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
          {/* Ambient Aurora & Grid */}
          <div
            aria-hidden="true"
            className="footer-aurora animate-footer-breathe pointer-events-none absolute top-1/2 left-1/2 z-0 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-[80px]"
          />
          <div
            aria-hidden="true"
            className="footer-bg-grid pointer-events-none absolute inset-0 z-0"
          />

          {/* Giant Parallax Watermark */}
          <div
            ref={giantTextRef}
            aria-hidden="true"
            className="footer-giant-bg-text pointer-events-none absolute -bottom-[3vh] left-1/2 z-0 -translate-x-1/2 whitespace-nowrap select-none"
          >
            {brandWatermark}
          </div>

          {/* 1. Diagonal Sleek Marquee */}
          <div className="absolute top-8 left-0 z-10 w-full -rotate-2 scale-110 overflow-hidden border-y border-[var(--border)] bg-[var(--background)]/70 py-3 shadow-2xl backdrop-blur-md">
            <div className="animate-footer-scroll-marquee flex w-max text-[11px] font-bold tracking-[0.28em] text-[var(--muted-foreground)] uppercase sm:text-xs">
              <MarqueeRow items={marqueeItems} />
              <MarqueeRow items={marqueeItems} />
              <MarqueeRow items={marqueeItems} />
              <MarqueeRow items={marqueeItems} />
            </div>
          </div>

          {/* 2. Center Heading & Magnetic Pill Actions */}
          <div className="relative z-10 mx-auto mt-16 flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6">
            <h2
              ref={headingRef}
              className="footer-text-glow mb-7 text-center text-4xl font-black tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {heading}
            </h2>

            <div ref={linksRef} className="flex w-full flex-col items-center gap-4">
              {primaryActions.length > 0 ? (
                <div className="flex w-full flex-wrap justify-center gap-4">
                  {primaryActions.map((action) =>
                    action.href ? (
                      <MagneticButton
                        key={action.label}
                        as="a"
                        href={action.href}
                        target={action.external ? "_blank" : undefined}
                        rel={action.external ? "noopener noreferrer" : undefined}
                        className="footer-glass-pill group flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold text-[var(--foreground)] sm:px-10 sm:py-5 md:text-base"
                      >
                        {action.icon}
                        <span>{action.label}</span>
                      </MagneticButton>
                    ) : (
                      <MagneticButton
                        key={action.label}
                        as="button"
                        type="button"
                        onClick={action.onClick}
                        className="footer-glass-pill group flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold text-[var(--foreground)] sm:px-10 sm:py-5 md:text-base"
                      >
                        {action.icon}
                        <span>{action.label}</span>
                      </MagneticButton>
                    )
                  )}
                </div>
              ) : null}

              {secondaryActions.length > 0 ? (
                <div className="mt-1 flex w-full flex-wrap justify-center gap-3 md:gap-4">
                  {secondaryActions.map((action) =>
                    action.href ? (
                      <MagneticButton
                        key={action.label}
                        as="a"
                        href={action.href}
                        target={action.external ? "_blank" : undefined}
                        rel={action.external ? "noopener noreferrer" : undefined}
                        className="footer-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] md:px-6 md:py-3 md:text-sm"
                      >
                        {action.icon}
                        <span>{action.label}</span>
                      </MagneticButton>
                    ) : (
                      <MagneticButton
                        key={action.label}
                        as="button"
                        type="button"
                        onClick={action.onClick}
                        className="footer-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] md:px-6 md:py-3 md:text-sm"
                      >
                        {action.icon}
                        <span>{action.label}</span>
                      </MagneticButton>
                    )
                  )}
                </div>
              ) : null}

              {tagline ? (
                <p className="mt-2 max-w-xl text-center text-xs text-[var(--text-subtle)] sm:text-sm">
                  {tagline}
                </p>
              ) : null}
            </div>
          </div>

          {/* 3. Bottom Bar */}
          <div className="relative z-20 flex w-full flex-col items-center justify-between gap-3 px-6 pb-6 md:flex-row md:px-12">
            <div className="order-2 text-[10px] font-semibold tracking-widest text-[var(--muted-foreground)] uppercase md:order-1 md:text-xs">
              {copyrightText}
            </div>

            <div className="footer-glass-pill order-1 flex cursor-default items-center gap-2 rounded-full px-5 py-2.5 md:order-2 md:px-6 md:py-3">
              <span className="text-[10px] font-bold tracking-widest text-[var(--muted-foreground)] uppercase md:text-xs">
                Crafted with
              </span>
              <span
                aria-hidden="true"
                className="animate-footer-heartbeat text-sm text-[var(--destructive)] md:text-base"
              >
                ❤
              </span>
              <span className="text-[10px] font-bold tracking-widest text-[var(--muted-foreground)] uppercase md:text-xs">
                by
              </span>
              <span className="ml-0.5 text-xs font-black tracking-normal text-[var(--foreground)] md:text-sm">
                {craftedBy}
              </span>
            </div>

            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="footer-glass-pill group order-3 flex h-12 w-12 items-center justify-center rounded-full text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <ArrowUp className="h-5 w-5 transform transition-transform duration-300 group-hover:-translate-y-1" />
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}
