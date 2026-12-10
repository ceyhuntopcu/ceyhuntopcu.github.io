/**
 * The things in the room you can click. Pin positions are percentages of the
 * scene, printed by scripts/room-svg.py — update both together.
 */
export type RoomObjectId =
  | "monitor"
  | "projects"
  | "games"
  | "music"
  | "travel"
  | "sports"
  | "contact"
  | "cat"
  | "window";

export type PanelId = "work" | "projects" | "contact";

export interface RoomObject {
  id: RoomObjectId;
  /** what you'd call it: "Monitor" */
  name: string;
  /** handwritten line above the title */
  kicker: string;
  body: string;
  pin: { left: number; top: number };
  /** list dot colour */
  dot: string;
  action?: { label: string; panel: PanelId };
}

export const roomObjects: RoomObject[] = [
  {
    id: "monitor",
    name: "Monitor",
    kicker: "work",
    body: "Where I've worked and what I build there.",
    pin: { left: 70.1, top: 26.7 },
    dot: "#f1d6ad",
    action: { label: "Turn on the screen", panel: "work" },
  },
  {
    id: "projects",
    name: "Corkboard",
    kicker: "things I made",
    body: "Polaroids of my side projects. Swipe through them.",
    pin: { left: 90.7, top: 31.1 },
    dot: "#b5875a",
    action: { label: "Look at the board", panel: "projects" },
  },
  {
    id: "games",
    name: "Controller",
    kicker: "games",
    body: "Rainbow Six Siege, Rocket League and CS2, depending on the night.",
    pin: { left: 71.8, top: 46.2 },
    dot: "#9cc5a1",
  },
  {
    id: "music",
    name: "Turntable",
    kicker: "music",
    body: "Mostly house. Something is always spinning while I code.",
    pin: { left: 34.1, top: 38.6 },
    dot: "#e8c27a",
  },
  {
    id: "travel",
    name: "Suitcase",
    kicker: "travel",
    body: "Japan and Korea are next. Ask me about the trip plans at your own risk.",
    pin: { left: 87.0, top: 50.8 },
    dot: "#c9776a",
  },
  {
    id: "sports",
    name: "Basketball",
    kicker: "sports",
    body: "Basketball, table tennis, running and padel.",
    pin: { left: 75.3, top: 66.4 },
    dot: "#d9783a",
  },
  {
    id: "contact",
    name: "The phone",
    kicker: "say hi",
    body: "Email, GitHub and LinkedIn. I actually reply.",
    pin: { left: 18.2, top: 51.4 },
    dot: "#d9a0a0",
    action: { label: "Get in touch", panel: "contact" },
  },
  {
    id: "cat",
    name: "The cat",
    kicker: "shh, sleeping",
    body: "Best not to wake it. It has had a long day of doing nothing.",
    pin: { left: 34.0, top: 55.8 },
    dot: "#e9dcc7",
  },
  {
    id: "window",
    name: "Window",
    kicker: "montréal, right now",
    body: "The room lights itself by the real hour in Montréal.",
    pin: { left: 13.5, top: 27.5 },
    dot: "#a7b4d6",
  },
];
