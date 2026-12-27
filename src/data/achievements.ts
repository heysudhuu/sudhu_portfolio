export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  institution: string;
  year: string;
  highlights: string[];
  imageUrl?: string;
}

export const achievements: AchievementItem[] = [
  {
    id: "future-tech-2024",
    title: "Top 3 — Future Tech 2024 Project Exhibition",
    subtitle: "Certificate of Appreciation for Project Innovation",
    description:
      "Presented a human-controlled Army Military Robot featuring 360-degree surveillance, movable arms, IR-based metal detection, and a first-aid storage compartment.",
    institution: "Chandigarh University",
    year: "2024",
    highlights: [
      "360-degree live surveillance camera mount",
      "Articulated movable arms",
      "IR-based metal detection module",
      "Integrated first-aid storage compartment",
    ],
  },
];
