type Skill = {
  name: string;
  use: string;
};

type SkillCategory = {
  id: "languages" | "frontend" | "backend" | "databases" | "cloud" | "tools";
  label: string;
  skills: readonly Skill[];
};

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "languages",
    label: "Programming languages",
    skills: [
      { name: "JavaScript", use: "Web application development." },
      { name: "TypeScript", use: "Typed frontend code for ZWIGATO." },
    ],
  },
  {
    id: "frontend",
    label: "Frontend development",
    skills: [{ name: "React", use: "User interfaces for the ZWIGATO platform." }],
  },
  {
    id: "backend",
    label: "Backend development",
    skills: [
      { name: "Node.js", use: "Runtime for ZWIGATO’s backend services." },
      { name: "Express.js", use: "Server-side web development in the MERN stack." },
      { name: "Microservices", use: "Service architecture for the ZWIGATO delivery platform." },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [{ name: "MongoDB", use: "Document storage for MERN applications." }],
  },
  {
    id: "cloud",
    label: "Cloud and DevOps",
    skills: [
      { name: "AWS", use: "Cloud infrastructure." },
      { name: "Docker", use: "Containerization for ZWIGATO’s deployment." },
      { name: "Vercel", use: "Web application hosting." },
      { name: "Render", use: "Application deployment and hosting." },
    ],
  },
  {
    id: "tools",
    label: "Tools and technologies",
    skills: [
      { name: "RabbitMQ", use: "Asynchronous messaging between ZWIGATO services." },
      { name: "Socket.IO", use: "Real-time updates in ZWIGATO." },
      { name: "MERN", use: "Full-stack development with MongoDB, Express.js, React, and Node.js." },
    ],
  },
];

