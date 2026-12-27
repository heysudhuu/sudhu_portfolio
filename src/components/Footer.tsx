"use client";

import * as React from "react";
import { ArrowUp, Code2, Mail, RotateCcw } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { usePreloader } from "@/components/PreloaderGate";

const emptySubscribe = () => () => {};

function useIstClock() {
  const subscribe = React.useCallback((cb: () => void) => {
    const id = setInterval(cb, 1000);
    return () => clearInterval(id);
  }, []);

  const getSnapshot = React.useCallback(() => {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  }, []);

  return React.useSyncExternalStore(subscribe, getSnapshot, () => "--:--:--");
}

export function Footer() {
  const { replayIntro } = usePreloader();
  const istTime = useIstClock();
  const year = React.useSyncExternalStore(
    emptySubscribe,
    () => String(new Date().getFullYear()),
    () => "2026"
  );

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#060608] text-white">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 lg:px-8">
        {/* Top split: Brand summary + 4 clean columns */}
        <div className="grid gap-10 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="flex flex-col gap-[3px]">
                <span className="h-[3px] w-4 rounded-full bg-cyan-400" />
                <span className="h-[3px] w-5 rounded-full bg-violet-500" />
                <span className="h-[3px] w-3.5 rounded-full bg-[#ff3d9a]" />
              </span>
              <span className="text-base font-bold tracking-tight">sudhu</span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-zinc-400">
              {profile.footerTagline}
            </p>
            <p className="mt-3 font-mono text-[11px] text-zinc-500">
              {profile.contact.email}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-8">
            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                Navigate
              </p>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li><a href="#about" className="hover:text-[#ff3d9a]">About</a></li>
                <li><a href="#projects" className="hover:text-[#ff3d9a]">Projects</a></li>
                <li><a href="#sqa-journey" className="hover:text-[#ff3d9a]">SQA Journey</a></li>
                <li><a href="#skills" className="hover:text-[#ff3d9a]">Skills</a></li>
              </ul>
            </div>

            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                Credentials
              </p>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li><a href="#testing-lab" className="hover:text-[#ff3d9a]">Testing Lab</a></li>
                <li><a href="#certifications" className="hover:text-[#ff3d9a]">35 Certs</a></li>
                <li><a href="#achievements" className="hover:text-[#ff3d9a]">Future Tech &apos;24</a></li>
                <li>
                  <a
                    href={profile.contact.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ff3d9a]"
                  >
                    Resume PDF
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                Connect
              </p>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li><a href="#contact" className="hover:text-[#ff3d9a]">Contact Form</a></li>
                <li>
                  <a href={`mailto:${profile.contact.email}`} className="hover:text-[#ff3d9a]">
                    Direct Email
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={replayIntro}
                    className="inline-flex items-center gap-1 hover:text-[#ff3d9a]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Replay Intro
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                Profiles
              </p>
              <div className="grid w-fit grid-cols-2 gap-2">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-zinc-300 transition hover:border-[#ff3d9a]/50 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-zinc-300 transition hover:border-[#ff3d9a]/50 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.contact.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HackerRank"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-zinc-300 transition hover:border-[#ff3d9a]/50 hover:text-white"
                >
                  <Code2 className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.contact.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-zinc-300 transition hover:border-[#ff3d9a]/50 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline honest telemetry/info strip */}
        <div className="grid gap-3 border-y border-white/10 py-4 font-mono text-[11px] text-zinc-400 sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Kharar, Punjab, India</span>
          </div>
          <div className="tabular-nums sm:text-center">
            IST <span className="text-zinc-100">{istTime}</span>
          </div>
          <div className="sm:text-right">
            B.E. CSE &apos;27 · <span className="text-zinc-100">6.2 CGPA</span>
          </div>
        </div>

        {/* Monumental Display Wordmark */}
        <div className="py-8 text-center">
          <p className="monumental-wordmark text-[clamp(2.4rem,9vw,7.4rem)] leading-[0.95] font-semibold tracking-[-0.04em] select-none">
            From Curious to Quality.
          </p>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-zinc-500 sm:flex-row">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10.5px] text-zinc-300 transition hover:border-[#ff3d9a]/50 hover:text-white"
          >
            <ArrowUp className="h-3 w-3" />
            BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
