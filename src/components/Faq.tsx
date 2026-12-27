"use client";

import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { recruiterFaqs } from "@/data/faq";
import { FaqAccordion } from "@/components/ui/faq-accordion";

export function Faq() {
  return (
    <section className="border-t border-zinc-200 bg-[#f6f6f7] py-14 text-[#09090b] sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sticky left prompt card */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-20">
              <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
                Quick answers.{" "}
                <span className="text-zinc-500">For recruiters.</span>
              </h2>
              <div className="mt-5 rounded-2xl border border-zinc-200 bg-[#ececef] p-5">
                <p className="text-sm font-semibold text-zinc-900">
                  Have a specific question?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                  Happy to share more about my projects, learning progress, or
                  availability for SQA internships and entry-level roles.
                </p>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#09090b] px-4 py-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-white transition hover:bg-[#db2777]"
                >
                  EMAIL ME
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right hairline accordion */}
          <div className="lg:col-span-8">
            <FaqAccordion items={recruiterFaqs} />
          </div>
        </div>
      </div>
    </section>
  );
}
