"use client";

import * as React from "react";
import AnimatorTitlePreloader, {
  type AnimatorPaletteInput,
} from "@/components/ui/animator-title-preloader";

const STORAGE_KEY = "sy_preloader_seen";

const CELER_SQA_PALETTE: AnimatorPaletteInput = {
  stage: "#060608",
  ink: "#f5f5f7",
  muted: "#a1a1aa",
  rough: "#22d3ee",
  ghost: "#ff3d9a",
  word0: "#c4b5fd",
  word1: "#f9a8d4",
  word2: "#ffffff",
  sleeve0: "#ff3d9a",
  sleeve1: "#be185d",
  sleeve2: "#4c0519",
  pattern: "#fbcfe8",
  speck: "#1e1b4b",
  skin0: "#c4b5fd",
  skin1: "#7c3aed",
  skin2: "#3b0764",
  nail: "#ede9fe",
  cuff: "#8b5cf6",
};

interface PreloaderContextValue {
  replayIntro: () => void;
}

const PreloaderContext = React.createContext<PreloaderContextValue>({
  replayIntro: () => {},
});

export function usePreloader() {
  return React.useContext(PreloaderContext);
}

export function PreloaderGate({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = React.useState(false);
  const [runId, setRunId] = React.useState(0);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forceIntro = params.get("intro") === "1";
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (forceIntro || !seen) {
      const raf = requestAnimationFrame(() => setShowIntro(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  React.useEffect(() => {
    if (!showIntro) {
      document.body.style.overflow = "";
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showIntro]);

  const handleComplete = React.useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
    setShowIntro(false);
  }, []);

  const replayIntro = React.useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setRunId((n) => n + 1);
    setShowIntro(true);
  }, []);

  return (
    <PreloaderContext.Provider value={{ replayIntro }}>
      {children}
      {showIntro ? (
        <div className="fixed inset-0 z-[100]" aria-label="Intro animation overlay">
          <AnimatorTitlePreloader
            key={runId}
            kicker="An SQA Journey"
            title="Portfolio"
            connector="of"
            name="Sudhanshu Yadav"
            scene="Sc. 01 — SQA Title Card"
            meta="QA · 2027"
            durationMs={4400}
            frames={120}
            preset="dusk"
            palette={CELER_SQA_PALETTE}
            label="Loading Sudhanshu Yadav's SQA Portfolio"
            displayFamily="var(--font-geist-sans), Inter, system-ui, sans-serif"
            monoFamily="var(--font-geist-mono), ui-monospace, monospace"
            height="100svh"
            onComplete={handleComplete}
          />
          <button
            type="button"
            onClick={handleComplete}
            className="fixed bottom-12 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-zinc-200 uppercase backdrop-blur-md transition hover:border-[#ff3d9a]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d9a]"
          >
            Click or Enter to Skip
          </button>
        </div>
      ) : null}
    </PreloaderContext.Provider>
  );
}
