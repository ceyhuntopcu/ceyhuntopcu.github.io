import { projects } from "./projects";

export const demos = [
  {
    slug: "art-library",
    desc: "Borrow original art from Montréal artists.",
    prompt: "Choose a painting and price a three-month rental.",
    duration: 11.6,
    videoLabel: "The Art Library: browse a collection, choose Night Swim and request a rental",
    moments: [
      [0, "Browse art"],
      [3.9, "Night Swim"],
      [5.9, "Rent"],
      [7.2, "Pick a date"],
      [9.05, "Delivery"],
    ] as const,
    story: [
      {
        paragraph:
          "Buying a painting after seeing it on a screen felt like a big commitment. I wanted to see it on my wall for a few months first.",
      },
      {
        paragraph:
          "I built a marketplace where artists can rent out pieces that would otherwise sit in the studio. Collectors can message the artist, arrange delivery and put their rent toward a purchase.",
      },
      { heading: "What to look for" },
      {
        paragraph:
          "The request updates the price as you choose a date and delivery method. The deposit is refundable. I wanted the collector to know what they’d pay before the artist approves anything.",
      },
      { paragraph: "Built with Next.js, TypeScript and Tailwind CSS." },
    ],
  },
  {
    slug: "ledger",
    desc: "A budget that reads my bank statements.",
    prompt: "Adjust a paycheck and see what’s left.",
    duration: 11.67,
    videoLabel: "Ledger: view the month, review purchases and set up a budget",
    moments: [
      [0, "The month"],
      [2.9, "Categories"],
      [6.9, "Transactions"],
      [9.9, "Paycheck split"],
    ] as const,
    story: [
      {
        paragraph:
          "Every budgeting app I tried struggled with my Wealthsimple and Scotiabank exports. I just wanted to know whether I’d stuck to the plan I made on payday.",
      },
      { heading: "From statements to a budget" },
      {
        paragraph:
          "I wrote a parser for each bank’s CSV and PDF formats. Editable rules give every transaction a category and a merchant. I can change a rule once instead of relabelling the same café every month.",
      },
      {
        paragraph:
          "Drizzle writes to Postgres. Server-rendered Next.js pages compare the planned split with my actual spending.",
      },
    ],
  },
  {
    slug: "yata",
    desc: "Review your purchases one swipe at a time.",
    prompt: "Decide which purchases you really needed.",
    duration: 11.2,
    videoLabel: "YATA: swipe transactions and see spending insights",
    moments: [
      [0, "Review purchases"],
      [6.9, "All done"],
      [7.9, "Insights"],
      [9.6, "Top merchants"],
    ] as const,
    story: [
      {
        paragraph:
          "Would you review every purchase on your statement if each one took just a swipe? That’s what our team wanted to find out with YATA, short for Yet Another Tinder App.",
      },
      { heading: "Before the next purchase" },
      {
        paragraph:
          "Reviewing a transaction is useful, but by then you’ve already spent the money. I wrote a native Android plugin in Java that lets YATA give you a nudge when you open a shopping app, if you’ve granted permission.",
      },
      {
        paragraph:
          "I also designed the four-step onboarding flow, including bank linking with Plaid. We used Ionic React and Capacitor to share one TypeScript codebase across iOS, Android, and the web.",
      },
      { paragraph: "The repo lives on a teammate’s GitHub." },
    ],
  },
].map((demo) => {
  const project = projects.find((project) => project.slug === demo.slug);
  if (!project?.clip || !project.repo) throw new Error("Missing project media: " + demo.slug);
  return {
    ...demo,
    name: project.name,
    url: project.repo,
    video: project.clip.video,
    poster: project.clip.poster,
    cover: `/portfolio/${demo.slug}-cover.webp`,
    strip: `/portfolio/${demo.slug}-strip.webp`,
  };
});

export type Demo = (typeof demos)[number];

export function projectIndex(hash: string) {
  if (hash === "#projects") return 0;
  return demos.findIndex(({ slug }) => hash === "#projects/" + slug);
}
