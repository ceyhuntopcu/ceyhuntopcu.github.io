export interface WorkEntry {
  company: string;
  url?: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights?: string[];
  tech?: string;
}

export const work: WorkEntry[] = [
  {
    company: "Planned",
    url: "https://planned.com",
    role: "Software Engineer",
    period: "jun 2026 — now",
    current: true,
    summary: "A Series B enterprise event management platform, building AI-native product experiences.",
    highlights: [
      "Built no-code builders that let customers create event websites and registration flows, end to end from database schema to UI.",
      "Built a task automation system with templates, auto-scheduled due dates and conditional logic, used by clients and the Customer Success team.",
      "Built a durable email pipeline on Temporal workers and queues for scheduled, triggered and bulk sends, with per-company branding.",
      "Built LLM agent features with LangChain, tool calling, retrieval and evaluation workflows.",
      "Built a shared component library used across the app.",
    ],
    tech: "TypeScript · React · Next.js · tRPC · PostgreSQL · Drizzle · LangChain · Temporal · Vercel",
  },
  {
    company: "Botpress",
    url: "https://botpress.com",
    role: "Full-Stack Developer",
    period: "may 2025 — may 2026",
    summary: "A Series B agentic AI startup for building and running chatbots at scale.",
    highlights: [
      "Designed and built a brand-new Integrations Hub from scratch, now where every Botpress user discovers, installs and configures integrations.",
      "Built the Get Started onboarding checklist shown to every new sign-up, improving activation and time to first bot.",
      "Built Vibe-Coder, a Claude-powered tool that deploys production bots through conversation, used internally to ship agents and by the sales team for demos.",
      "Shipped Pipedrive and Chatwoot integrations so customers can connect their bots to outside tools.",
      "Built client-facing AI agents and joined customer calls to gather requirements and debug issues.",
    ],
    tech: "TypeScript · React · Next.js · Node.js · Express · Tailwind CSS · PostgreSQL · Docker",
  },
  {
    company: "Haivision",
    url: "https://www.haivision.com",
    role: "Cloud DevOps Intern",
    period: "jan 2023 — may 2023",
    summary: "Live-video infrastructure.",
    highlights: [
      "Automated CI/CD workflows in Python and Node.js, replacing manual deployment steps.",
      "Ran a cloud cost analysis that found optimization opportunities across the infrastructure.",
    ],
    tech: "Python · Node.js · Postman",
  },
  {
    company: "Haivision",
    url: "https://www.haivision.com",
    role: "Software Development Engineer in Test Intern",
    period: "sep 2022 — jan 2023",
    summary: "Testing for live-video backend services.",
    highlights: [
      "Designed API test suites for backend services, catching regressions before release.",
      "Automated QA runs in Azure DevOps and TeamCity pipelines.",
    ],
    tech: "Azure DevOps · TeamCity · Postman",
  },
  {
    company: "Concordia University",
    role: "BEng, Software Engineering (co-op)",
    period: "jan 2020 — aug 2025",
    summary: "Bachelor of Engineering in Software Engineering, Montréal.",
  },
];
