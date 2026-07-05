import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Montreal",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Live Montréal time, ticking every second. */
export function useLocalClock(): string {
  const [time, setTime] = useState(() => formatter.format(new Date()));

  useEffect(() => {
    const tick = window.setInterval(() => {
      setTime(formatter.format(new Date()));
    }, 1_000);
    return () => window.clearInterval(tick);
  }, []);

  return time;
}
