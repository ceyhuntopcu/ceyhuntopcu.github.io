export type Light = "night" | "golden" | "day";

// Approximate Montréal sunrise/sunset (local clock, decimal hours), Jan → Dec.
const SUNRISE = [7.5, 7.0, 7.0, 6.4, 5.5, 5.1, 5.3, 6.0, 6.6, 7.2, 6.9, 7.4];
const SUNSET = [16.6, 17.3, 18.9, 19.6, 20.3, 20.7, 20.6, 20.0, 19.1, 18.1, 16.4, 16.2];

/** How the room is lit at a Montréal time. `hour` is decimal, `month` is 1–12. */
export function lightFor(hour: number, month: number): Light {
  const rise = SUNRISE[month - 1];
  const set = SUNSET[month - 1];
  if (hour < rise || hour >= set + 0.5) return "night";
  if (hour < rise + 1 || hour >= set - 1) return "golden";
  return "day";
}

/** Snow falls past the window from November to March. */
export function isSnowSeason(month: number): boolean {
  return month >= 11 || month <= 3;
}

const parts = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  hour: "2-digit",
  minute: "2-digit",
  month: "numeric",
  hourCycle: "h23",
});

export interface MontrealTime {
  /** "23:41" */
  clock: string;
  /** decimal hours, e.g. 23.68 */
  hour: number;
  /** 1–12 */
  month: number;
}

export function montrealTime(date: Date): MontrealTime {
  const get = (type: string) =>
    Number(parts.formatToParts(date).find((p) => p.type === type)?.value ?? 0);
  const h = get("hour");
  const m = get("minute");
  return {
    clock: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    hour: h + m / 60,
    month: get("month"),
  };
}
