export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  qaPerspectives: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: "Full-Stack" | "Cybersecurity" | "AI & Vision" | "Systems & Web";
  period?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "prevu",
    title: "PREVU",
    tagline: "Student academic resource & CBT practice platform",
    description:
      "PREVU is a full-stack academic resource platform designed to help university students access university notes, previous-year question papers (PYQs), study materials, and CBT practice tests.",
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
    features: [
      "Subject-wise academic resources and study notes",
      "Previous-year question papers (PYQs)",
      "CBT practice tests for exam preparation",
      "Search and filtering workflows",
      "Authentication and database integration via Supabase",
    ],
    qaPerspectives: [
      "Search, subject filter, and empty-result edge cases",
      "Auth flows, protected routes, and session expiry",
      "CBT timer accuracy, answer persistence, and scoring logic",
      "Responsive layout checks across mobile and desktop",
    ],
    liveUrl: "https://prevutech.in/",
    githubUrl: "https://github.com/heysudhuu/prevu",
    featured: true,
    category: "Full-Stack",
    period: "2026",
  },
  {
    id: "phishguard-ai",
    title: "PhishGuard-AI",
    tagline: "AI-assisted phishing & suspicious URL detection",
    description:
      "PhishGuard-AI analyzes suspicious URLs and threat patterns to help flag potentially malicious websites and improve everyday online safety awareness.",
    tech: ["JavaScript", "HTML", "CSS", "URL Analysis"],
    features: [
      "Suspicious URL pattern analysis",
      "Phishing detection workflow",
      "Clear risk feedback for safer browsing",
    ],
    qaPerspectives: [
      "Malformed, empty, overly long, and unicode URL inputs",
      "False-positive vs. false-negative boundary cases",
      "Protocol handling (http, https, missing scheme)",
    ],
    githubUrl: "https://github.com/heysudhuu/PhishGuard-AI",
    featured: true,
    category: "Cybersecurity",
    period: "2026",
  },
  {
    id: "shield",
    title: "SHIELD",
    tagline: "Python cybersecurity toolkit with desktop UI",
    description:
      "A modern cybersecurity toolkit built in Python that provides essential security utilities through an intuitive desktop interface.",
    tech: ["Python", "Cybersecurity", "Desktop UI", "Git"],
    features: [
      "Bundled essential security utilities in one workspace",
      "Intuitive desktop interface for guided workflows",
      "Modular Python tooling structure",
    ],
    qaPerspectives: [
      "Invalid user inputs and graceful error handling",
      "UI responsiveness during background utility checks",
      "Cross-environment dependency and startup validation",
    ],
    githubUrl: "https://github.com/heysudhuu/SHIELD",
    featured: true,
    category: "Cybersecurity",
    period: "2026",
  },
  {
    id: "cricket-ai-analyzer",
    title: "Cricket AI Analyzer",
    tagline: "Real-time cricket shot analysis with pose estimation",
    description:
      "An AI-powered desktop application for real-time cricket shot analysis using pose estimation, biomechanics, and explainable coaching feedback.",
    tech: ["Python", "OpenCV", "PyTorch", "NumPy", "Pandas"],
    features: [
      "Pose estimation and player movement tracking",
      "Shot mechanics and biomechanics analysis",
      "Explainable coaching feedback generation",
    ],
    qaPerspectives: [
      "Low-light, occluded, or varied frame-rate video inputs",
      "Missing file or unsupported codec error states",
      "Consistency of keypoint tracking across repeated clips",
    ],
    githubUrl: "https://github.com/heysudhuu/cricket-ai-analyzer",
    featured: true,
    category: "AI & Vision",
    period: "2026",
  },
  {
    id: "six-sigma-metaliks",
    title: "SixSigmaMetaliks",
    tagline: "Modern web presence built with TypeScript",
    description:
      "A responsive web application built with TypeScript and deployed on Vercel for a clean, accessible business showcase.",
    tech: ["TypeScript", "React.js", "Next.js", "Vercel"],
    features: [
      "Responsive multi-section layout",
      "Fast static/modern frontend delivery",
      "Clean component architecture",
    ],
    qaPerspectives: [
      "Navigation anchor accuracy and mobile viewport checks",
      "Image loading, contrast, and link integrity verification",
    ],
    liveUrl: "https://six-sigma-metaliks.vercel.app",
    githubUrl: "https://github.com/heysudhuu/SixSigmaMetaliks",
    featured: false,
    category: "Full-Stack",
    period: "2026",
  },
  {
    id: "tagmybook-rfid",
    title: "TagMyBook RFID Library System",
    tagline: "Smart RFID-based library checkout & dashboards",
    description:
      "A smart RFID-based library checkout system combining Arduino hardware integration with an ASP.NET Core Web API, SQL Server, and student & admin dashboards.",
    tech: ["Arduino", "ASP.NET Core Web API", "SQL Server", "HTML"],
    features: [
      "RFID-assisted book checkout workflow",
      "REST API backend connected to SQL Server",
      "Separate student and admin dashboard views",
    ],
    qaPerspectives: [
      "Duplicate scan handling and invalid RFID tag states",
      "API response codes and database consistency on checkout",
      "Role separation between student and admin views",
    ],
    githubUrl: "https://github.com/heysudhuu/TagMyBook-RFID-Library-System",
    featured: false,
    category: "Systems & Web",
    period: "2025",
  },
  {
    id: "hand-gesture-keyboard",
    title: "Hand-Gesture Virtual Keyboard",
    tagline: "Touchless typing powered by OpenCV & MediaPipe",
    description:
      "Control a virtual keyboard using hand gestures. Built with Python, OpenCV, MediaPipe, and PyAutoGUI to detect finger taps and simulate real-time typing.",
    tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    features: [
      "Real-time hand landmark tracking",
      "Finger-tap detection mapped to virtual keys",
      "Touchless human-computer interaction prototype",
    ],
    qaPerspectives: [
      "Debounce behavior to prevent duplicate key presses",
      "Webcam disconnect fallback and varied lighting conditions",
    ],
    githubUrl:
      "https://github.com/heysudhuu/Hand-Gesture-Controlled-Virtual-Keyboards",
    featured: false,
    category: "AI & Vision",
    period: "2025",
  },
  {
    id: "lms-searching",
    title: "Library Management System (Searching)",
    tagline: "Efficient book lookup & availability tracking in Java",
    description:
      "A Java-based library management searching project designed to streamline finding books, checking availability, and navigating library records.",
    tech: ["Java", "Searching Algorithms", "OOP"],
    features: [
      "Structured book search workflow",
      "Availability status lookup",
      "Account and record organization",
    ],
    qaPerspectives: [
      "Case sensitivity, partial matches, and not-found queries",
      "Empty catalog and boundary input validation",
    ],
    githubUrl:
      "https://github.com/heysudhuu/library-Management-System-Searching",
    featured: false,
    category: "Systems & Web",
    period: "2025",
  },
];
