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
      "Built much of the attendee-facing event platform: event site, registration and survey builders, ticketing, guest lists, hotel requests and agendas.",
      "Rebuilt checklists with templates, automatic due dates, spreadsheet import and AI-drafted reminders, used by clients and the Customer Success team.",
      "Shipped email campaigns and company branding settings.",
      "Built AI features: an admin AI chat for events, plan-builder memory with evals, and AI summaries for the Slack digest.",
      "Built shared UI building blocks used across the app.",
    ],
    tech: "TypeScript · React · Next.js · tRPC · PostgreSQL · Drizzle · LangChain · Temporal · Resend · Vercel",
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
      "Automated CI/CD workflows in Python and Node.js, cutting manual deployment effort by 40%.",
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
      "Designed API test suites for backend services, reducing production defects by 25%.",
      "Automated QA in Azure DevOps and TeamCity, making the pipeline 30% more efficient.",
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
