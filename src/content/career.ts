type CareerEntry = {
  title: string;
  organization?: string;
  period?: string;
  description?: string;
  highlights?: readonly { label: string; description: string }[];
  metric?: string;
  topics?: readonly string[];
  link?: { href: string; label: string };
};

type CareerSection = {
  id: "experience" | "education" | "achievements";
  title: string;
  entries: readonly CareerEntry[];
};

export const careerSections: readonly CareerSection[] = [
  {
    id: "experience",
    title: "Experience",
    entries: [
      {
        title: "Independent Software Developer",
        description: "I build full-stack applications through self-driven projects, working across the interface, APIs, and data layer.",
        highlights: [
          {
            label: "Full-stack development",
            description: "Built React interfaces backed by REST APIs for inventory operations and team task management.",
          },
          {
            label: "Backend and real-time systems",
            description: "Used Node.js microservices, RabbitMQ events, and Socket.IO updates to connect orders and rider workflows in ZWIGATO.",
          },
          {
            label: "Databases",
            description: "Used MongoDB in ZWIGATO and PostgreSQL transactions to keep orders and stock changes consistent in the Inventory & Order Management System.",
          },
        ],
        link: { href: "/work/zwigato", label: "Read the ZWIGATO case study" },
      },
    ],
  },
  {
    id: "education",
    title: "Education",
    entries: [
      {
        title: "Bachelor of Technology (B.Tech), Electronics and Communication",
        organization: "Jaypee Institute of Information Technology, Noida",
        period: "2022–2026",
      },
    ],
  },
  {
    id: "achievements",
    title: "Achievements",
    entries: [
      {
        metric: "200+",
        title: "Data Structures and Algorithms problems solved",
        organization: "Across LeetCode and GeeksforGeeks",
        topics: ["Arrays", "Trees", "Graphs", "Recursion", "Dynamic programming"],
      },
    ],
  },
];

