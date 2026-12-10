export interface Project {
  /** used in the shareable #projects/<slug> link */
  slug: string;
  name: string;
  /** handwritten caption on the polaroid */
  caption: string;
  /** one or two lines for the card */
  description: string;
  why: string;
  how: string;
  features: string[];
  tech: string;
  repo?: string;
  /** shown when the work wasn't mine alone */
  credit?: string;
  /** polaroid photo tint behind the clip */
  tint: string;
  /** short muted loop + still, under public/clips/ */
  clip?: { video: string; poster: string; shape: "wide" | "phone" };
  shots?: { src: string; alt: string }[];
}

export const projects: Project[] = [
  {
    slug: "ledger",
    name: "Ledger",
    caption: "where my money goes",
    description:
      "My own expense tracker. It reads Wealthsimple and Scotiabank statements, sorts every purchase, and checks my paycheck split against what I actually spent.",
    why: "Every budgeting app I tried choked on Wealthsimple and Scotiabank exports, and none of them could tell me whether my paycheck split was actually holding. So I built the one I wanted.",
    how: "Statements come in as CSV or PDF. Bank-specific parsers turn them into transactions, a rules engine gives each one a category and a merchant, and everything lands in Postgres through Drizzle. The dashboard and budget pages are server-rendered Next.js pages that read straight from the database, behind Auth.js sign-in.",
    features: [
      "Imports CSV and PDF statements from Wealthsimple and Scotiabank",
      "Sorts every transaction automatically, using rules I can edit",
      "Monthly dashboard: spent, received and kept, by day and by category",
      "Merchants and recurring payments at a glance",
      "Paycheck budget that compares the planned split with real spending",
    ],
    tech: "Next.js · Neon Postgres · Drizzle · Auth.js · Vercel",
    repo: "https://github.com/ceyhuntopcu/expense-tracker",
    tint: "#9cc5a1",
    clip: { video: "/clips/ledger.webm", poster: "/clips/ledger.jpg", shape: "wide" },
    shots: [
      { src: "/shots/ledger-2.jpg", alt: "Ledger dashboard for November: spent, received and kept, with spending by day" },
      { src: "/shots/ledger-1.jpg", alt: "Spending by category, six months of spending and budget progress bars" },
      { src: "/shots/ledger-3.jpg", alt: "The budget page splitting a paycheck across categories" },
    ],
  },
  {
    slug: "art-library",
    name: "The Art Library",
    caption: "art you can borrow",
    description:
      "Rent or buy art from independent artists. Artists list work from their studio, and people borrow it for their walls.",
    why: "Original art is a big commitment to buy blind. Renting a piece for a few months lets people live with it first, and gives artists income from work that would otherwise sit in the studio.",
    how: "A Next.js and TypeScript app with two sides. Collectors browse, save, rent or buy, and message artists. Artists get a studio to list work and handle rental requests. The rent flow covers the start date, rental length, delivery or pick-up and a refundable deposit, with the price summary updating as you go.",
    features: [
      "Browse and filter the whole collection",
      "Artwork pages with rent-or-buy pricing and details",
      "Rental requests with dates, delivery and hanging, and a deposit",
      "Saved works and messages with artists",
      "A studio for artists to manage listings and rentals",
    ],
    tech: "Next.js · TypeScript · Tailwind CSS",
    repo: "https://github.com/ceyhuntopcu/the-art-library",
    tint: "#e8c27a",
    clip: { video: "/clips/art-library.webm", poster: "/clips/art-library.jpg", shape: "wide" },
    shots: [
      { src: "/shots/art-library-1.jpg", alt: "The collection grid with paintings to rent or buy" },
      { src: "/shots/art-library-2.jpg", alt: "An artwork page with rental and purchase prices" },
      { src: "/shots/art-library-3.jpg", alt: "The request-to-rent form with dates, delivery and price summary" },
    ],
  },
  {
    slug: "yata",
    name: "YATA",
    caption: "yet another tinder app",
    description:
      "A money-awareness app for iOS, Android and the web. Swipe through your transactions Tinder-style and get a nudge when a spending app opens.",
    why: "Most people never look at their transactions. YATA makes it a quick swipe: right if it was necessary, left if it wasn't. After a week you can see exactly where the money really went.",
    how: "Ionic React and Capacitor ship one TypeScript codebase to iOS, Android and the web. Plaid links the bank account. A custom Android plugin written in Java reads foreground app usage through UsageStatsManager, so a monitoring service can send a nudge the moment a spending app opens.",
    features: [
      "Swipe through transactions: right for necessary, left for not",
      "Spending summary with categories, top merchants and insights",
      "4-step onboarding with haptics and permissions asked one at a time",
      "Bank linking with Plaid",
      "Real-time nudges when a spending app opens (Android)",
    ],
    tech: "Ionic React · Capacitor · TypeScript · Java · Plaid",
    repo: "https://github.com/AugustDG/yet-another-tinder-app",
    credit: "A team project. The repo lives on a teammate's GitHub.",
    tint: "#d9a0a0",
    clip: { video: "/clips/yata.webm", poster: "/clips/yata.jpg", shape: "phone" },
    shots: [
      { src: "/shots/yata-1.jpg", alt: "Swiping a transaction card" },
      { src: "/shots/yata-2.jpg", alt: "All transactions reviewed, with confetti" },
      { src: "/shots/yata-3.jpg", alt: "Spending summary with categories and top merchants" },
    ],
  },
  {
    slug: "setup",
    name: "My setup",
    caption: "where the code happens",
    description:
      "The dotfiles behind my Mac: shell, prompt, terminal, editor, git and the coding-agent setup I use every day.",
    why: "I set up new machines often enough that doing it by hand got old, and I like knowing exactly what's installed and why.",
    how: "Every config lives in one repo, and GNU Stow links each one into place. One command sets up a new Mac the way I like it.",
    features: [
      "zsh with a Starship prompt",
      "Ghostty for the terminal, Zed for the editor",
      "Git config and aliases",
      "My coding-agent setup",
      "One-command install on a fresh Mac",
    ],
    tech: "zsh · Starship · Ghostty · Zed · GNU Stow",
    repo: "https://github.com/ceyhuntopcu/dotfiles",
    tint: "#a7b4d6",
  },
];

export const earlierProjects =
  "Before these: OpusWeb, a microservices ERP my capstone team built for BG Communications to run translation work (clients, HR, projects and invoicing), and Butler, a MERN condo management app with reservations, finances, real-time notifications and role-based access.";
