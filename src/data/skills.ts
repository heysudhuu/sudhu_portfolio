export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export const coreSkillGroups: SkillGroup[] = [
  {
    title: "Programming & Database",
    subtitle: "Core languages and relational data foundations",
    items: ["Python", "SQL / MySQL", "Java", "JavaScript"],
  },
  {
    title: "Web Development",
    subtitle: "Full-stack interfaces and backend frameworks",
    items: ["HTML", "CSS", "React.js", "Next.js", "Tailwind CSS", "Flask"],
  },
  {
    title: "Tools & Technologies",
    subtitle: "Version control, data stores, and computer vision / ML libraries",
    items: [
      "Git",
      "GitHub",
      "PostgreSQL",
      "Supabase",
      "OpenCV",
      "NumPy",
      "Pandas",
      "PyTorch",
    ],
  },
  {
    title: "Cybersecurity & Networking Basics",
    subtitle: "Foundational interest supporting a security-aware QA mindset",
    items: [
      "Cybersecurity Basics",
      "Network Security",
      "Computer Networks",
      "Ethical Hacking Foundations",
      "Kali Linux Basics",
      "Phishing & URL Analysis",
      "Information Security Basics",
      "Digital Forensics Basics",
      "IoT & 5G/6G Fundamentals",
      "Web Security Awareness",
    ],
  },
];

export const sqaLearningGroups: SkillGroup[] = [
  {
    title: "Manual Testing",
    subtitle: "Structured QA fundamentals and defect workflows",
    items: [
      "Software Testing Fundamentals",
      "Test Scenarios",
      "Test Case Writing",
      "Functional Testing",
      "Regression Testing",
      "Exploratory Testing",
      "Bug Reporting",
      "Defect Life Cycle",
    ],
  },
  {
    title: "Automation Testing",
    subtitle: "Scripting, frameworks, and API validation topics",
    items: [
      "Python for Test Automation",
      "Selenium WebDriver",
      "PyTest",
      "Test Automation Frameworks",
      "API Testing",
      "Automated Regression Testing",
    ],
  },
];
