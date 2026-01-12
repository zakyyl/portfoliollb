export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  responsibilities: string[];
  color: string;
}

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Member of Student Executive Board (BEM)",
    company: "Universitas Dinamika Bangsa",
    location: "Jambi, Indonesia",
    period: "2022 — 2023",
    description:
      "Actively involved in student organization activities, contributing to planning, coordination, and communication between students and university management.",
    responsibilities: [
      "Contributed to planning and organizing various student activities and campus events",
      "Acted as a liaison between students and university representatives to convey aspirations",
      "Participated in coordinating social and academic programs",
      "Worked collaboratively within a team to ensure smooth execution of activities"
    ],
    color: "var(--color-primary)"
  },
  {
    id: 2,
    title: "Workshop & Campus Event Committee (Secretary)",
    company: "Universitas Dinamika Bangsa",
    location: "Jambi, Indonesia",
    period: "2023",
    description:
      "Handled administrative and documentation tasks to support the successful execution of workshops and campus events.",
    responsibilities: [
      "Prepared and managed event administration including meeting minutes and official correspondence",
      "Coordinated with committee members and speakers to ensure event readiness",
      "Managed event documentation and reporting",
      "Ensured completeness and organization of administrative documents"
    ],
    color: "var(--color-accent-1)"
  },
  {
    id: 3,
    title: "Graduation & New Student Orientation Committee",
    company: "Universitas Dinamika Bangsa",
    location: "Jambi, Indonesia",
    period: "2023 — 2024",
    description:
      "Supported technical and logistical aspects of graduation ceremonies and new student orientation programs.",
    responsibilities: [
      "Assisted in managing technical and logistical needs during events",
      "Collaborated with team members to coordinate event execution",
      "Handled on-site coordination to ensure activities ran smoothly",
      "Resolved issues that arose during preparation and implementation stages"
    ],
    color: "var(--color-accent-2)"
  }
];
