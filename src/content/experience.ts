export const roles = [
  {
    key: "planned",
    company: "Planned",
    period: "Jun 2026 – Present",
    role: "Software Engineer",
    summary:
      "I built tools that let organizers compare venues, publish event websites, and manage registration without writing code. I also built the pages guests use to book rooms and sign up for sessions.",
    stories: [
      {
        title: "AI for guest requests",
        body: "Guests often mention special requests in passing, like asking for a quiet room. I built a feature that uses AI to pull those requests out of their messages. The planner can review and edit what it found before emailing the supplier.",
      },
      {
        title: "Automated checklists",
        body: "I built a way for teams to turn their spreadsheets into reusable checklists. Each event gets only the tasks that apply to it, with owners and deadlines filled in automatically. A deadline can depend on a milestone, like a contract being signed, or on someone finishing another task.",
      },
      {
        title: "Email delivery pipeline",
        body: "I built a pipeline for scheduled campaigns and automatic guest updates. The challenge was handling a send that stopped halfway through a guest list. I gave each delivery a unique ID and tracked its status so the system could pick up where it left off without emailing anyone twice.",
      },
    ],
  },
  {
    key: "bot",
    company: "Botpress",
    period: "May 2025 – May 2026",
    role: "Full-Stack Developer",
    summary:
      "I built the Integrations Hub and the onboarding experience for everyone who signed up for Botpress. I also worked directly with customers to build and deploy AI agents for their teams.",
    stories: [
      {
        title: "One Integrations Hub across multiple products",
        body: "I designed and built the marketplace where people find, install, and configure integrations for their agents. I shipped the Hub as a reusable npm package. That let us improve the experience in one place and share it across multiple Botpress products.",
      },
      {
        title: "From sign-up to a first working agent",
        body: "I built the onboarding flow that guided every new user through deploying their first agent. For live demos, I created Vibe-Coder so the sales team could take an idea someone described on a call and show them a working bot before the call ended.",
      },
      {
        title: "Connecting agents to the tools customers use",
        body: "I shipped integrations that let agents work with sales data in Pipedrive, support conversations in Chatwoot, and web data from Apify. I also joined customer calls to understand what teams needed their agents to do and helped debug issues in production.",
      },
    ],
  },
] as const;
export const haivision = {
  key: "hai",
  company: "Haivision",
  url: "https://www.haivision.com/",
  period: "Sep 2022 – May 2023",
  role: "Testing & DevOps Intern",
  summary:
    "I spent two internships working on live video software at Haivision. I started out testing the APIs behind it, then moved to the cloud team to automate deployments.",
  internships: [
    {
      title: "Software Development Engineer in Test Intern",
      period: "Sep 2022 – Jan 2023",
      body: "I wrote tests for the APIs behind our live video services. I set them up to run automatically in Azure DevOps and TeamCity so we could catch regressions before a release.",
    },
    {
      title: "Cloud DevOps Intern",
      period: "Jan 2023 – May 2023",
      body: "I moved to the cloud team and wrote Python and Node.js scripts to replace manual deployment steps. I also dug into our cloud spending to find places where we could cut costs.",
    },
  ],
} as const;

export const carouselRoles = [haivision, ...roles] as const;
export type Role = (typeof roles)[number];
export type Company = (typeof carouselRoles)[number]["key"];
export type ExperienceTab = Company | "jobs";
export const earlierRoles = [
  { ...haivision, role: "Software Testing & Cloud DevOps Intern" },
  { company: "Concordia University", period: "2020 – 2025", role: "BEng, Software Engineering (Co-op)" },
];
