"use client";

import {
  Calendar,
  Compass,
  GraduationCap,
  MapPin,
  Sparkles,
  University,
} from "lucide-react";
import { profile } from "@/data/profile";
import { ScrollManifesto } from "@/components/ui/scroll-manifesto";

const cardIcons = [
  GraduationCap,
  University,
  Sparkles,
  Calendar,
  Compass,
  MapPin,
];

export function About() {
  return (
    <section
      id="about"
      className="bg-[#f6f6f7] py-16 text-[#09090b] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-[0.18em] text-zinc-500 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff3d9a]" />
          <span>About Sudhanshu</span>
          <span className="text-zinc-300">·</span>
          <span className="text-zinc-700">CU &apos;27</span>
          <span className="text-zinc-300">·</span>
          <span className="text-zinc-700">6.2 CGPA</span>
        </div>

        {/* Scroll-linked Progressive Opacity Manifesto */}
        <ScrollManifesto
          text="I am a Computer Science Engineering student at Chandigarh University pursuing Software Quality Assurance—developing skills in manual testing, automation testing, Python, SQL, and SDLC & STLC, paired with foundational interest in cybersecurity, network security, and careful edge-case thinking."
          className="max-w-5xl text-2xl leading-[1.22] font-normal tracking-[-0.025em] text-[#09090b] sm:text-4xl lg:text-[2.75rem]"
        />

        {/* Inline focus chips */}
        <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="rounded-full bg-[#09090b] px-3 py-1 font-medium text-white">
            Primary Focus: SQA
          </span>
          <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-zinc-700">
            Secondary Interest: Cybersecurity &amp; Networking Basics
          </span>
          <span className="rounded-full border border-pink-300 bg-pink-50 px-3 py-1 text-pink-700">
            Open to QA Internships &amp; Entry-Level Roles
          </span>
        </div>

        {/* Hairline 6-cell Swiss info grid */}
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-zinc-200 bg-white sm:grid-cols-2 lg:grid-cols-3">
          {profile.infoCards.map((card, index) => {
            const Icon = cardIcons[index % cardIcons.length];
            return (
              <div
                key={card.label}
                className="border-b border-r border-zinc-200 p-5 transition hover:bg-zinc-50 last:border-b-0 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-last-child(-n+3)]:border-b-0"
              >
                <div className="mb-2 flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-[#ff3d9a]" />
                  <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                    {card.label}
                  </span>
                </div>
                <p className="text-sm font-medium text-zinc-900">{card.value}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
