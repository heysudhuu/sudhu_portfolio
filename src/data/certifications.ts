export type CertificationCategory =
  | "Cybersecurity & Networks"
  | "Databases, SQL & APIs"
  | "Python, AI & UX"
  | "Web & Full-Stack"
  | "Blockchain, DevOps & Git"
  | "IoT & Embedded"
  | "Competitions & Recognition";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  credentialUrl?: string;
  category: CertificationCategory;
  source: "LinkedIn Certifications" | "LinkedIn Posts";
  featured?: boolean;
  highlight?: string;
  imageUrl?: string;
}

export const certificationCategories: ("All" | CertificationCategory)[] = [
  "All",
  "Cybersecurity & Networks",
  "Databases, SQL & APIs",
  "Python, AI & UX",
  "Web & Full-Stack",
  "Blockchain, DevOps & Git",
  "IoT & Embedded",
  "Competitions & Recognition",
];

/**
 * 35 unique verified credentials merged from:
 * - LinkedIn Licenses & certifications (26 items)
 * - LinkedIn Posts / uploaded certificates (9 unique items; duplicates omitted)
 *
 * Mismatched LinkedIn skill tags (e.g., Selenium on Ethical Hacking or CSS on
 * Databases/SQL) are intentionally excluded for factual accuracy.
 */
export const certifications: CertificationItem[] = [
  // Featured / Priority Credentials
  {
    id: "isea-siiec-2026",
    title:
      "National Workshop on Secure and Intelligent IoT in the Era of Edge, Cloud, and 6G Networks (ISEA-SIIEC 2026)",
    issuer: "IIT Guwahati & Chandigarh University (ISEA Phase III, MeitY)",
    issued: "Feb 2026",
    credentialId: "ISEA/SIIEC/2026/CU/069",
    category: "Cybersecurity & Networks",
    source: "LinkedIn Posts",
    featured: true,
    highlight: "National Workshop · Govt. of India Initiative",
  },
  {
    id: "hackerrank-python-basic",
    title: "Python (Basic) — Certificate of Accomplishment",
    issuer: "HackerRank",
    issued: "Aug 2024",
    credentialId: "779993CBC802",
    credentialUrl: "https://www.hackerrank.com/profile/hey_sudhu",
    category: "Python, AI & UX",
    source: "LinkedIn Posts",
    featured: true,
    highlight: "Skill Verification Test",
  },
  {
    id: "cu-summer-training-dotnet",
    title:
      "Summer Training 2025: Full Stack Mastery with C#/.NET — Developer's Guide to Dynamic Web Apps",
    issuer: "Chandigarh University (Dept. of CSE)",
    issued: "Jun 2025",
    credentialId: "Ref. No. 160",
    category: "Web & Full-Stack",
    source: "LinkedIn Posts",
    featured: true,
    highlight: "6-Week In-House Training",
  },
  {
    id: "macquarie-forensics",
    title: "Cyber Security: Essentials for Forensics",
    issuer: "Macquarie University (Coursera)",
    issued: "Jul 2026",
    credentialId: "MVZUBINWUH0N",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/MVZUBINWUH0N",
    category: "Cybersecurity & Networks",
    source: "LinkedIn Certifications",
    featured: true,
    highlight: "Specialization",
  },
  {
    id: "meta-databases",
    title: "Introduction to Databases",
    issuer: "Meta (Coursera)",
    issued: "Apr 2025",
    credentialId: "WCXRGT0E1I8K",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/WCXRGT0E1I8K",
    category: "Databases, SQL & APIs",
    source: "LinkedIn Certifications",
    featured: true,
  },
  {
    id: "linkedin-rest-apis",
    title: "Learning REST APIs",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/0ddad190b2f9615a5bc73ff3cdb2978182bc8757935f6431714c03aa47f1fbb8/",
    category: "Databases, SQL & APIs",
    source: "LinkedIn Certifications",
    featured: true,
  },
  {
    id: "microsoft-ai-ml",
    title: "AI and Machine Learning Algorithms and Techniques",
    issuer: "Microsoft (Coursera)",
    issued: "Oct 2026",
    credentialId: "EE1CCC61KBO5",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/EE1CCC61KBO5",
    category: "Python, AI & UX",
    source: "LinkedIn Certifications",
    featured: true,
  },
  {
    id: "google-ux-foundations",
    title: "Foundations of User Experience (UX) Design",
    issuer: "Google (Coursera)",
    issued: "Apr 2025",
    credentialId: "E8CTKRKFHD58",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/E8CTKRKFHD58",
    category: "Python, AI & UX",
    source: "LinkedIn Certifications",
    featured: true,
  },
  {
    id: "cu-blockchain-az",
    title:
      "Blockchain A-Z: A Deep Dive into Building Decentralized Applications",
    issuer: "Chandigarh University (Dept. of CSE)",
    issued: "Jul 2024",
    credentialId: "CU/UIE/CSE/VAC/ BL849",
    category: "Blockchain, DevOps & Git",
    source: "LinkedIn Posts",
    featured: true,
    highlight: "36-Hr Value-Added Course · 86% Score",
  },

  // Cybersecurity & Networks
  {
    id: "packt-ethical-hacking",
    title: "Ethical Hacking Foundations & Network Security",
    issuer: "Packt (Coursera)",
    issued: "Feb 2026",
    credentialId: "9DB3V4S6E9H7",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/9DB3V4S6E9H7",
    category: "Cybersecurity & Networks",
    source: "LinkedIn Certifications",
  },
  {
    id: "infosys-ethical-hacking",
    title: "Ethical Hacking Masterclass",
    issuer: "Infosys Springboard",
    issued: "Jan 2025",
    credentialUrl: "https://verify.onwingspan.com",
    category: "Cybersecurity & Networks",
    source: "LinkedIn Posts",
  },
  {
    id: "board-infinity-kali",
    title: "Kali Linux",
    issuer: "Board Infinity (Coursera)",
    issued: "Apr 2025",
    credentialId: "ITMWF5E6JNIB",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/ITMWF5E6JNIB",
    category: "Cybersecurity & Networks",
    source: "LinkedIn Certifications",
  },
  {
    id: "imt-5g",
    title: "5G Network Fundamentals",
    issuer: "Institut Mines-Télécom (Coursera)",
    issued: "Mar 2025",
    expires: "Mar 2035",
    credentialId: "MSV3CCXM8BAZ",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/MSV3CCXM8BAZ",
    category: "Cybersecurity & Networks",
    source: "LinkedIn Certifications",
  },

  // Databases, SQL & APIs
  {
    id: "credly-sql-data-science",
    title: "Databases and SQL for Data Science",
    issuer: "Coursera / Credly",
    issued: "Apr 2025",
    credentialUrl:
      "https://www.credly.com/badges/9ecdeb35-3239-4fe2-aad2-d4a5b8c574a7/linked_in_profile",
    category: "Databases, SQL & APIs",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-sql-essential",
    title: "SQL Essential Training",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/6334084c78ba23cc320d08936cc03c04170f341e9815e27bddb12836e36dc341/",
    category: "Databases, SQL & APIs",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-nosql-essential",
    title: "NoSQL Essential Training",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/3946c5e6b3d8a11bcb0ce380004f4a8cfe80a169536842aa5025c0efd0115914/",
    category: "Databases, SQL & APIs",
    source: "LinkedIn Certifications",
  },

  // Python, AI & UX
  {
    id: "ai-sashakt-pledge",
    title: "AI Responsibility Pledge — \"I'm AI Sashakt\"",
    issuer: "MeitY, INDIAai, AI Impact Summit & Intel",
    issued: "Feb 2026",
    credentialUrl: "https://aipledge.indiaai.gov.in/",
    category: "Python, AI & UX",
    source: "LinkedIn Posts",
    highlight: "Digital Certificate & Badge",
  },
  {
    id: "intel-ai-entrepreneurship",
    title: "AI for Entrepreneurship",
    issuer: "Intel Technology India & Skill India Digital Hub",
    issued: "Mar 2025",
    category: "Python, AI & UX",
    source: "LinkedIn Posts",
  },

  // Web & Full-Stack
  {
    id: "board-infinity-dotnet-spec",
    title: ".NET FullStack Developer",
    issuer: "Board Infinity (Coursera)",
    issued: "Jun 2025",
    credentialId: "WQNV0AKYACVT",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/WQNV0AKYACVT",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
    highlight: "Specialization",
  },
  {
    id: "board-infinity-dotnet-backend",
    title: "Backend Development for .NET Full Stack",
    issuer: "Board Infinity (Coursera)",
    issued: "2025",
    credentialUrl:
      "https://coursera.org/share/8d8cb9adc167f387f20fb1be872cc7e9",
    category: "Web & Full-Stack",
    source: "LinkedIn Posts",
  },
  {
    id: "linkedin-become-fullstack",
    title: "Become a Full-Stack Web Developer",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/07bac21e7d71913e87bb7cccf88d8f51e61ab6c6508dbb20680f2f0078a3a83f/",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
    highlight: "Learning Path",
  },
  {
    id: "linkedin-react-essential",
    title: "React Essential Training",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/e13bae3d3cce0c221d5072a7f4d34acd645ed28c704bffc681bcf73fe33748f6/",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-node-essential",
    title: "Node.js Essential Training",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/e91078bef777be1cf22426f3fad781f3a0fe1aa9aaac196badea69db20535157/",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-js-essential",
    title: "JavaScript Essential Training",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/b8c1df00ad3f171d4655d4c8a4122a345a1018087d758deb2a6c406157ae4dd1/",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-es6",
    title: "Learning ECMAScript 6+ (ES6+)",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/68c688b8c94834516d9324e547ba29e304ac6601c5185911beb4052707a788b1/",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-search-webdev",
    title: "Search Techniques for Web Developers",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/c3ab4f146c0c5b3afc7ce825031bbdbb6420a8764136779ce2d37eb1e910b98e/",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-html-essential",
    title: "HTML Essential Training (2020)",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/70b7801c44cc19fd597dcde52d0e832d2dec2d9bfd6f00ff0d2a634708c86708/",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-css-essential",
    title: "CSS Essential Training",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/5c8e17fb193f4ee6f2a09d86db137c3fe4073655117d45ebb8cc0bccf2f31991/",
    category: "Web & Full-Stack",
    source: "LinkedIn Certifications",
  },

  // Blockchain, DevOps & Git
  {
    id: "linkedin-devops",
    title: "DevOps Foundations",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/b01aecc5ecdd9abbda2bfaae635085346ab897d7e40cfefdd198a5e94245dcd3/",
    category: "Blockchain, DevOps & Git",
    source: "LinkedIn Certifications",
  },
  {
    id: "linkedin-git",
    title: "Git Essential Training",
    issuer: "LinkedIn Learning",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/512321333e3ce2f08585f3dbd9aa3da29bfbc8f0ff28de2b967e598fb02d62ca/",
    category: "Blockchain, DevOps & Git",
    source: "LinkedIn Certifications",
  },

  // IoT & Embedded
  {
    id: "uci-arduino-c",
    title: "The Arduino Platform and C Programming",
    issuer: "University of California, Irvine (Coursera)",
    issued: "Nov 2024",
    credentialId: "IUUXGHOTG9TD",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/IUUXGHOTG9TD",
    category: "IoT & Embedded",
    source: "LinkedIn Certifications",
  },
  {
    id: "uci-interfacing-arduino",
    title: "Interfacing with the Arduino",
    issuer: "University of California, Irvine (Coursera)",
    issued: "Oct 2024",
    credentialId: "YW94LZWWV21O",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/YW94LZWWV21O",
    category: "IoT & Embedded",
    source: "LinkedIn Certifications",
  },

  // Competitions & Recognition
  {
    id: "unstop-prep4placement",
    title:
      "Certificate of Excellence — Prep4Placement Management Daily Quiz Series",
    issuer: "Unstop",
    issued: "Sep 2025",
    category: "Competitions & Recognition",
    source: "LinkedIn Posts",
    highlight: "Rank 1033 · Daily Quiz (08 Sep 2025)",
  },
  {
    id: "unstop-algoarena-qualifier",
    title: "AlgoArena 2.0 — Qualifier Quiz Participation",
    issuer: "Unstop",
    issued: "Sep 2025",
    credentialId: "3ca7e80f-5c12-41f2-b6e0-1743a9a013d8",
    credentialUrl:
      "https://unstop.com/certificate-preview/3ca7e80f-5c12-41f2-b6e0-1743a9a013d8",
    category: "Competitions & Recognition",
    source: "LinkedIn Certifications",
  },
  {
    id: "unstop-algoarena-screening",
    title: "AlgoArena 2.0 — Screening Participation",
    issuer: "Unstop",
    issued: "Sep 2025",
    credentialId: "dc20e9e7-e257-42f4-8133-3756c78f6832",
    credentialUrl:
      "https://unstop.com/certificate-preview/dc20e9e7-e257-42f4-8133-3756c78f6832",
    category: "Competitions & Recognition",
    source: "LinkedIn Certifications",
  },
];
