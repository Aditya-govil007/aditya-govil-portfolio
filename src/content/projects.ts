export type ProjectMotif = "shelves" | "waveform" | "kanban";

export type ProjectUrls = {
  repository: string;
  liveDemo?: { href: string; note?: string };
  apiDocumentation?: string;
};

type Project = {
  slug: string;
  name: string;
  field: string;
  summary: string;
  stack: readonly string[];
  urls: ProjectUrls;
};

export const zwigato = {
  slug: "zwigato",
  name: "ZWIGATO",
  field: "Food delivery platform",
  summary: "One order crosses four workflows. ZWIGATO connects customers, restaurants, riders, and admins through a React frontend and Node.js microservices.",
  stack: ["React", "TypeScript", "Node.js", "MongoDB", "RabbitMQ", "Socket.IO", "Razorpay", "Stripe", "Docker"],
  previewSteps: [
    { label: "Payment verified", icon: "payment" },
    { label: "Order ready", icon: "restaurant" },
    { label: "Rider notified", icon: "rider" },
  ],
  urls: {
    repository: "https://github.com/Aditya-govil007/Zwigato---Zomato_Clone",
    liveDemo: {
      href: "https://zwigato-zomato-clone.vercel.app",
      note: "The demo requires Google sign-in.",
    },
  },
} as const satisfies Project & { previewSteps: readonly { label: string; icon: "payment" | "restaurant" | "rider" }[] };

export const supportingProjects: readonly (Project & { motif: ProjectMotif })[] = [
  {
    slug: "inventory-order-management",
    name: "Inventory & Order Management System",
    field: "Inventory operations",
    summary: "Manage products, customers, and multi-item orders. A single database transaction checks stock and deducts inventory when an order is placed. The dashboard surfaces low-stock products.",
    stack: ["React", "Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker Compose"],
    urls: {
      repository: "https://github.com/Aditya-govil007/inventory-order-management-system",
      liveDemo: { href: "https://inventory-order-management-system-eight.vercel.app/" },
      apiDocumentation: "https://github.com/Aditya-govil007/inventory-order-management-system#api-documentation-summary",
    },
    motif: "shelves",
  },
  {
    slug: "ai-mock-interview",
    name: "AI Mock Interview Platform",
    field: "Interview practice",
    summary: "Practice with questions generated for a role and tech stack, capture spoken answers with speech-to-text, and review AI-generated feedback.",
    stack: ["Next.js", "React", "Gemini API", "Clerk", "Drizzle ORM", "Neon PostgreSQL"],
    urls: {
      repository: "https://github.com/Aditya-govil007/AI-Mock-Interview-Platform",
      liveDemo: {
        href: "https://ai-mock-interview-eight-murex.vercel.app/",
        note: "The demo requires sign-in.",
      },
    },
    motif: "waveform",
  },
  {
    slug: "team-task-manager",
    name: "Team Task Manager",
    field: "Team collaboration",
    summary: "A shared workspace for managing projects, assigning tasks, and tracking progress on a Kanban board. Admin and member roles govern access to project and task workflows.",
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "JWT"],
    urls: {
      repository: "https://github.com/Aditya-govil007/team-task-manager",
      liveDemo: {
        href: "https://team-task-manager-1-qcxf.onrender.com/",
        note: "The demo requires sign-in.",
      },
    },
    motif: "kanban",
  },
];

export const deliveryStages = [
  {
    title: "Payment confirmed",
    channel: "RabbitMQ",
    description: "After Razorpay or Stripe verification, the payment service publishes PAYMENT_SUCCESS. The restaurant service marks the order paid and placed, then sends a new-order notification to the restaurant’s Socket.IO room.",
  },
  {
    title: "Ready for pickup",
    channel: "RabbitMQ",
    description: "When the restaurant marks the order ready, it publishes ORDER_READY_FOR_RIDER. The rider service queries MongoDB for nearby verified, available riders and sends an offer to each rider’s room.",
  },
  {
    title: "Delivery in progress",
    channel: "Socket.IO",
    description: "Rider assignment and order status changes reach the relevant user and restaurant rooms. The customer’s order map listens for rider location updates during delivery.",
  },
] as const;

export const zwigatoWorkflows = [
  {
    id: "customer",
    label: "Customer",
    title: "From restaurant discovery to delivery tracking",
    description: "Customers browse restaurants and menus, manage a cart and delivery address, and check out with Razorpay or Stripe. The order view shows status and rider location updates.",
  },
  {
    id: "restaurant",
    label: "Restaurant",
    title: "From menu management to pickup",
    description: "Restaurant operators manage their profile and menu. Paid orders appear in the restaurant dashboard, where operators update order status and mark orders ready for riders.",
  },
  {
    id: "rider",
    label: "Rider",
    title: "From nearby offer to completed delivery",
    description: "Verified riders can go available, receive nearby order offers, accept an order, and update delivery status. While navigating an active delivery, the rider map can send location updates to the customer.",
  },
  {
    id: "admin",
    label: "Admin",
    title: "Review restaurant and rider profiles",
    description: "Admins see pending restaurant and rider profiles in a dedicated dashboard. Verification endpoints use authentication and an admin role check.",
  },
] as const;

