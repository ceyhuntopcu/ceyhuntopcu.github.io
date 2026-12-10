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
      "A money-awareness phone app. Swipe through your transactions Tinder-style and get a nudge when a spending app opens.",
    story: "Includes a custom Android plugin that detects the foreground app in real time.",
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
  "Before these: OpusWeb, an ERP my capstone team shipped to a real translation company, and Butler, a condo management app for tenants and building admins.";
