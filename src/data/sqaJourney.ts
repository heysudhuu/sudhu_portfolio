export type JourneyStatus = "learning" | "practicing" | "completed";

export interface JourneyTopic {
  id: string;
  title: string;
  note: string;
  status: JourneyStatus;
}

export interface JourneyTrack {
  id: "manual" | "automation";
  code: string;
  title: string;
  description: string;
  topics: JourneyTopic[];
}

/**
 * Editable SQA roadmap.
 * Update any topic's `status` to "learning", "practicing", or "completed"
 * as you genuinely progress. Nothing is marked completed automatically.
 */
export const sqaJourneyTracks: JourneyTrack[] = [
  {
    id: "manual",
    code: "Track 01",
    title: "Manual Testing",
    description:
      "Building strong quality fundamentals, systematic verification habits, and clear defect reporting.",
    topics: [
      {
        id: "m-fundamentals",
        title: "Fundamentals of Software Testing",
        note: "Core testing principles, verification vs. validation, QA mindset.",
        status: "learning",
      },
      {
        id: "m-sdlc-stlc",
        title: "SDLC and STLC",
        note: "How testing integrates across software development and testing phases.",
        status: "learning",
      },
      {
        id: "m-scenarios-cases",
        title: "Test Scenarios and Test Cases",
        note: "Writing clear preconditions, steps, expected outcomes, and edge cases.",
        status: "learning",
      },
      {
        id: "m-func-nonfunc",
        title: "Functional and Non-Functional Testing",
        note: "Distinguishing feature behavior from performance, usability, and security.",
        status: "learning",
      },
      {
        id: "m-smoke-sanity",
        title: "Smoke and Sanity Testing",
        note: "Rapid build verification checks and targeted post-fix validation.",
        status: "learning",
      },
      {
        id: "m-regression",
        title: "Regression Testing",
        note: "Ensuring new changes do not break existing application workflows.",
        status: "learning",
      },
      {
        id: "m-exploratory",
        title: "Exploratory Testing",
        note: "Curious, charter-based discovery beyond scripted happy paths.",
        status: "learning",
      },
      {
        id: "m-bug-lifecycle",
        title: "Bug Reporting and Defect Life Cycle",
        note: "Severity vs. priority, reproducible steps, and tracking states.",
        status: "learning",
      },
      {
        id: "m-documentation",
        title: "Test Documentation",
        note: "Test plans, traceability matrices, and concise execution notes.",
        status: "learning",
      },
    ],
  },
  {
    id: "automation",
    code: "Track 02",
    title: "Automation Testing",
    description:
      "Leveraging Python and developer foundations to move toward reliable, repeatable automated checks.",
    topics: [
      {
        id: "a-python",
        title: "Python Fundamentals for Automation",
        note: "Functions, OOP basics, exceptions, and clean scripting habits.",
        status: "learning",
      },
      {
        id: "a-selenium",
        title: "Selenium WebDriver",
        note: "Core browser driver architecture and automated UI interactions.",
        status: "learning",
      },
      {
        id: "a-locators",
        title: "Locators and Web Elements",
        note: "CSS selectors, XPath strategies, forms, and DOM inspection.",
        status: "learning",
      },
      {
        id: "a-browser-auto",
        title: "Browser Automation",
        note: "Navigation flows, alerts, frames, and multi-tab interactions.",
        status: "learning",
      },
      {
        id: "a-waits",
        title: "Waits and Synchronization",
        note: "Implicit, explicit, and fluent waits for dynamic web apps.",
        status: "learning",
      },
      {
        id: "a-pytest",
        title: "PyTest",
        note: "Assertions, fixtures, markers, and structured test discovery.",
        status: "learning",
      },
      {
        id: "a-pom",
        title: "Page Object Model (POM)",
        note: "Separating page selectors from reusable test logic.",
        status: "learning",
      },
      {
        id: "a-ddt",
        title: "Data-Driven Testing",
        note: "Parameterized cases powered by CSV/JSON test datasets.",
        status: "learning",
      },
      {
        id: "a-api",
        title: "API Testing",
        note: "HTTP methods, status codes, JSON payload checks, and REST contracts.",
        status: "learning",
      },
      {
        id: "a-frameworks",
        title: "Git and Automation Frameworks",
        note: "Version-controlled suites, clean branching, and CI-ready layouts.",
        status: "learning",
      },
    ],
  },
];
