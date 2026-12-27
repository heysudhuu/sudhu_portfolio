export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  log: string;
  highlight: string;
}

export const qualityProcessSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Understand the System",
    summary:
      "Read requirements, trace user flows, and align with SDLC & STLC goals before checking behavior.",
    log: "› scope: requirements · user flows · edge inputs",
    highlight: "Context first",
  },
  {
    step: "02",
    title: "Design Test Scenarios",
    summary:
      "Map out positive, negative, boundary, and security-aware scenarios to cover real-world usage.",
    log: "› scenarios: happy path · invalid input · empty state",
    highlight: "Structured thinking",
  },
  {
    step: "03",
    title: "Verify Carefully",
    summary:
      "Check functional accuracy, responsiveness, and exploratory edge cases across devices and states.",
    log: "› checks: functional · UI · regression checklist",
    highlight: "Detail-driven",
  },
  {
    step: "04",
    title: "Report Clearly",
    summary:
      "Document reproducible steps, expected vs. actual results, and severity so fixes move fast.",
    log: "› report: repro steps · expected · actual · severity",
    highlight: "Actionable output",
  },
];
