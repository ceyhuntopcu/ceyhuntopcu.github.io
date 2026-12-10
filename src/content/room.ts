/**
 * The things in the room you can click. 2D pin positions are percentages of the
 * SVG scene, printed by scripts/room-svg.py; anchors are the matching 3D spots.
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
  /** same spot in room units for the 3D scene: [along right wall, along left wall, height] */
  anchor: [number, number, number];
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
    anchor: [4.9, 0.6, 5.2],
    dot: "#f1d6ad",
    action: { label: "Turn on the screen", panel: "work" },
  },
  {
    id: "projects",
    name: "Corkboard",
    kicker: "things I made",
    body: "Polaroids of my side projects. Swipe through them.",
    pin: { left: 90.7, top: 31.1 },
    anchor: [8.7, 0, 6.0],
    dot: "#b5875a",
    action: { label: "Look at the board", panel: "projects" },
  },
  {
    id: "games",
    name: "Controller",
    kicker: "games",
    body: "Rainbow Six Siege, Rocket League and CS2, depending on the night.",
    pin: { left: 71.8, top: 46.2 },
    anchor: [6.6, 1.95, 3.2],
    dot: "#9cc5a1",
  },
  {
    id: "music",
    name: "Turntable",
    kicker: "music",
    body: "Mostly house. Something is always spinning while I code.",
    pin: { left: 34.1, top: 38.6 },
    anchor: [1.0, 4.4, 3.0],
    dot: "#e8c27a",
  },
  {
    id: "travel",
    name: "Suitcase",
    kicker: "travel",
    body: "Japan and Korea are next. Ask me about the trip plans at your own risk.",
    pin: { left: 87.0, top: 50.8 },
    anchor: [8.75, 0.85, 2.9],
    dot: "#c9776a",
  },
  {
    id: "sports",
    name: "Basketball",
    kicker: "sports",
    body: "Basketball, table tennis, running and padel.",
    pin: { left: 75.3, top: 66.4 },
    anchor: [9.0, 3.6, 1.6],
    dot: "#d9783a",
  },
  {
    id: "contact",
    name: "The phone",
    kicker: "say hi",
    body: "Email, GitHub and LinkedIn. I actually reply.",
    pin: { left: 18.2, top: 51.4 },
    anchor: [1.1, 7.9, 2.5],
    dot: "#d9a0a0",
    action: { label: "Get in touch", panel: "contact" },
  },
  {
    id: "cat",
    name: "The cat",
    kicker: "shh, sleeping",
    body: "Best not to wake it. It has had a long day of doing nothing.",
    pin: { left: 34.0, top: 55.8 },
    anchor: [3.2, 6.5, 1.9],
    dot: "#e9dcc7",
  },
  {
    id: "window",
    name: "Window",
    kicker: "montréal, right now",
    body: "The room lights itself by the real hour in Montréal.",
    pin: { left: 13.5, top: 27.5 },
    anchor: [0, 7.8, 6.2],
    dot: "#a7b4d6",
  },
];
