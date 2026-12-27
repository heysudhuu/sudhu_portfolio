export interface TestingLabSlot {
  id: string;
  title: string;
  description: string;
  icon:
    | "FileCheck2"
    | "Bug"
    | "ListChecks"
    | "Bot"
    | "Braces"
    | "RefreshCcw";
  status: "Planned" | "In Progress" | "Published";
  artifactUrl?: string;
}

/**
 * Honest Testing Lab slots.
 * Replace `status` and add `artifactUrl` only after completing and
 * documenting real testing exercises.
 */
export const testingLabSlots: TestingLabSlot[] = [
  {
    id: "manual-test-cases",
    title: "Manual Test Cases",
    description:
      "Structured test case sheets with preconditions, steps, test data, and expected vs. actual results.",
    icon: "FileCheck2",
    status: "Planned",
  },
  {
    id: "bug-reports",
    title: "Bug Reports",
    description:
      "Reproducible defect logs covering severity, priority, environment details, and screenshots.",
    icon: "Bug",
    status: "Planned",
  },
  {
    id: "test-scenarios",
    title: "Test Scenarios",
    description:
      "High-level positive, negative, and boundary test scenarios mapped to core user journeys.",
    icon: "ListChecks",
    status: "Planned",
  },
  {
    id: "selenium-scripts",
    title: "Selenium Automation Scripts",
    description:
      "Browser automation exercises using Python, Selenium WebDriver, explicit waits, and PyTest.",
    icon: "Bot",
    status: "Planned",
  },
  {
    id: "api-testing",
    title: "API Testing",
    description:
      "REST endpoint checks validating HTTP status codes, headers, schemas, and error payloads.",
    icon: "Braces",
    status: "Planned",
  },
  {
    id: "regression-reports",
    title: "Regression Testing Reports",
    description:
      "Checklists and summaries verifying core flows after iterative code changes and releases.",
    icon: "RefreshCcw",
    status: "Planned",
  },
];

export const testingLabEmptyMessage =
  "Practical testing projects are currently being developed. Check back as I document my testing journey.";
