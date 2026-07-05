import { useEffect, useState } from "react";

export type DayPart = "dawn" | "day" | "dusk" | "night";

export function dayPartFor(hour: number): DayPart {
  if (hour >= 5 && hour < 8) return "dawn";
  if (hour >= 8 && hour < 17) return "day";
  if (hour >= 17 && hour < 21) return "dusk";
  return "night";
}

export function greetingFor(hour: number): string {
  if (hour >= 5 && hour < 12) return "good morning";
  if (hour >= 12 && hour < 17) return "good afternoon";
  if (hour >= 17 && hour < 21) return "good evening";
  return "hello, night owl";
}

/** Keeps <html data-daypart> in sync with the visitor's clock. */
export function useTimeOfDay(): { dayPart: DayPart; greeting: string } {
  const [hour, setHour] = useState(() => new Date().getHours());

  useEffect(() => {
    const tick = window.setInterval(() => {
      setHour(new Date().getHours());
    }, 60_000);
    return () => window.clearInterval(tick);
  }, []);

  const dayPart = dayPartFor(hour);

  useEffect(() => {
    document.documentElement.dataset.daypart = dayPart;
  }, [dayPart]);

  return { dayPart, greeting: greetingFor(hour) };
}
