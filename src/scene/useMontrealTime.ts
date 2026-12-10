import { useEffect, useState } from "react";
import { montrealTime, type MontrealTime } from "./light";

/** Montréal time, refreshed every 30 seconds. */
export function useMontrealTime(): MontrealTime {
  const [time, setTime] = useState(() => montrealTime(new Date()));

  useEffect(() => {
    const tick = window.setInterval(() => setTime(montrealTime(new Date())), 30_000);
    return () => window.clearInterval(tick);
  }, []);

  return time;
}
