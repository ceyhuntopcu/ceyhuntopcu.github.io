export interface Project {
  name: string;
  /** handwritten caption on the polaroid */
  caption: string;
  description: string;
  /** shown once someone swipes right */
  story: string;
  tech: string;
  repo?: string;
  /** polaroid photo tint behind the clip */
  tint: string;
  /** short muted loop + still, under public/clips/ */
  clip?: { video: string; poster: string; shape: "wide" | "phone" };
}

export const projects: Project[] = [
  {
    name: "Ledger",
    caption: "where my money goes",
    description:
      "My own expense tracker. It reads Wealthsimple and Scotiabank statements, sorts every purchase, and checks my paycheck split against what I actually spent.",
    story: "Built because no budgeting app understood Canadian bank exports. It parses CSV and PDF statements.",
    tech: "Next.js · Neon Postgres · Drizzle · Auth.js · Vercel",
    repo: "https://github.com/ceyhuntopcu/expense-tracker",
    tint: "#9cc5a1",
    clip: { video: "/clips/ledger.webm", poster: "/clips/ledger.jpg", shape: "wide" },
  },
  {
    name: "The Art Library",
    caption: "art you can borrow",
    description:
      "Rent or buy art from independent artists. Artists list work from their studio, and people borrow it for their walls.",
    story: "Browse, rent, buy, save favourites and message artists, plus a studio for artists to manage rentals.",
    tech: "Next.js · TypeScript",
    repo: "https://github.com/ceyhuntopcu/the-art-library",
    tint: "#e8c27a",
    clip: { video: "/clips/art-library.webm", poster: "/clips/art-library.jpg", shape: "wide" },
  },
  {
    name: "YATA",
    caption: "yet another tinder app",
    description:
      "A cross-platform money-awareness app (iOS, Android, web). Swipe through your transactions Tinder-style, link your bank with Plaid, and get a nudge when a spending app opens.",
    story: "A 4-step onboarding with haptics and progressive permissions, plus a custom Android plugin that detects spending apps in real time to send context-aware nudges.",
    tech: "Ionic React · Capacitor · Java · Plaid",
    repo: "https://github.com/AugustDG/yet-another-tinder-app",
    tint: "#d9a0a0",
    clip: { video: "/clips/yata.webm", poster: "/clips/yata.jpg", shape: "phone" },
  },
  {
    name: "My setup",
    caption: "where the code happens",
    description:
      "The dotfiles behind my Mac: shell, prompt, terminal, editor, git and the coding-agent setup I use every day.",
    story: "One command sets up a new Mac the way I like it.",
    tech: "zsh · Starship · Ghostty · Zed · GNU Stow",
    repo: "https://github.com/ceyhuntopcu/dotfiles",
    tint: "#a7b4d6",
  },
];

export const earlierProjects =
  "Before these: OpusWeb, a microservices ERP my capstone team built for BG Communications to run translation work (clients, HR, projects and invoicing), and Butler, a MERN condo management app with reservations, finances, real-time notifications and role-based access.";
