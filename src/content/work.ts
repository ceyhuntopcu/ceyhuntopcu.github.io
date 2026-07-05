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
    summary: "The AI operating system for corporate events.",
    highlights: [
      "Building the supplier marketplace — search, filters, maps, and listing experiences over 42,000+ suppliers.",
      "Reworking payments: invoice views, shared table primitives, share-link and download flows.",
      "Shipping internal spaces end to end — browse, availability, bookings dashboard.",
    ],
    tech: "TypeScript · React · Node.js · GCP",
  },
  {
    company: "Botpress",
    url: "https://botpress.com",
    role: "Full-Stack Developer",
    period: "sep 2025 — may 2026",
    summary: "Agentic AI platform for building and running chatbots at scale.",
    highlights: [
      "Designed and built the Integrations Hub from scratch — discover, install, and configure third-party integrations.",
      "Built Vibe-Coder, an internal Claude-powered tool that deploys production bots through conversation.",
      "Shipped the Get Started onboarding checklist and integrations for Pipedrive & Chatwoot.",
    ],
    tech: "TypeScript · React · Next.js · PostgreSQL",
  },
  {
    company: "Haivision",
    url: "https://www.haivision.com",
    role: "Cloud DevOps & SDET Intern",
    period: "sep 2022 — may 2023",
    summary:
      "Two co-op terms: automated CI/CD workflows, API test suites, and QA pipelines for live-video infrastructure.",
    tech: "Python · Node.js · Azure DevOps",
  },
  {
    company: "Concordia University",
    role: "BEng, Software Engineering (co-op)",
    period: "2020 — 2025",
    summary:
      "Also TA'd software requirements & deployment — guided 60+ students through OOP and software design.",
  },
];
