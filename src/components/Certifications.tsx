"use client";

import * as React from "react";
import {
  Award,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
} from "lucide-react";
import {
  certificationCategories,
  certifications,
  type CertificationCategory,
} from "@/data/certifications";

export function Certifications() {
  const [category, setCategory] = React.useState<"All" | CertificationCategory>(
    "All"
  );
  const [query, setQuery] = React.useState("");
  const [expanded, setExpanded] = React.useState(false);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return certifications.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q) ||
        (item.credentialId || "").toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const showToggle = category === "All" && !query.trim() && filtered.length > 9;
  const visible = showToggle && !expanded ? filtered.slice(0, 9) : filtered;

  return (
    <section
      id="certifications"
      className="bg-[#f6f6f7] py-16 text-[#09090b] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sticky left controls */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-20">
              <p className="mb-2 font-mono text-[10.5px] tracking-[0.18em] text-[#db2777] uppercase">
                Verified Credentials
              </p>
              <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
                {certifications.length} Certificates.{" "}
                <span className="text-zinc-500">All real.</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                Merged &amp; deduplicated from LinkedIn Certifications (26) and
                uploaded certificate posts (9 unique), keeping real IDs and
                verification links.
              </p>

              <div className="relative mt-5">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  id="certifications-search"
                  name="certifications-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search title, issuer, or ID..."
                  aria-label="Search certifications"
                  className="w-full rounded-xl border border-zinc-300 bg-white py-2.5 pr-3.5 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#09090b] focus:outline-none"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {certificationCategories.map((cat) => {
                  const active = category === cat;
                  const count =
                    cat === "All"
                      ? certifications.length
                      : certifications.filter((c) => c.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCategory(cat);
                        if (cat !== "All") setExpanded(true);
                      }}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                        active
                          ? "border-[#09090b] bg-[#09090b] text-white"
                          : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                      }`}
                    >
                      {cat}{" "}
                      <span className="ml-0.5 font-mono text-[10px] opacity-70">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right clean hairline-divided ledger */}
          <div className="lg:col-span-8">
            {visible.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-500">
                No certifications matched &quot;{query}&quot;.
              </div>
            ) : (
              <div className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                {visible.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex flex-col justify-between gap-2.5 p-4 transition hover:bg-zinc-50 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-50 text-[#db2777]">
                        <Award className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold leading-snug text-zinc-900">
                          {cert.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-zinc-600">
                          {cert.issuer}{" "}
                          <span className="text-zinc-300">·</span>{" "}
                          <span className="font-mono text-[10.5px] text-zinc-500">
                            {cert.issued}
                          </span>
                        </p>
                        {cert.highlight || cert.credentialId ? (
                          <div className="mt-1.5 flex flex-wrap items-center gap-2">
                            {cert.highlight ? (
                              <span className="rounded border border-pink-200 bg-pink-50 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-pink-700">
                                {cert.highlight}
                              </span>
                            ) : null}
                            {cert.credentialId ? (
                              <span className="font-mono text-[10px] text-zinc-500 break-all">
                                ID: {cert.credentialId}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div className="pl-11 sm:shrink-0 sm:pl-0">
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 font-mono text-[10px] font-medium text-zinc-800 transition hover:border-[#db2777] hover:text-[#db2777]"
                        >
                          VERIFY
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="font-mono text-[10px] text-zinc-400">
                          LinkedIn Post
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {showToggle ? (
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setExpanded((e) => !e)}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-[#09090b]"
                >
                  {expanded ? (
                    <>
                      SHOW FEATURED 9
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      VIEW ALL {certifications.length} CERTIFICATES
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
