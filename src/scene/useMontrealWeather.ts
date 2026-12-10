import { useEffect, useState } from "react";

export type WeatherKind = "clear" | "cloudy" | "rain" | "snow";

export interface Weather {
  kind: WeatherKind;
  tempC: number;
  /** a short sentence for the window note */
  line: string;
  /** a few words for the intro's live line */
  short: string;
}

// WMO weather codes, as Open-Meteo reports them
function kindFor(code: number): WeatherKind {
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return "rain";
  if (code >= 1) return "cloudy";
  return "clear";
}

const WORDS: Record<WeatherKind, string> = {
  clear: "and clear",
  cloudy: "and grey",
  rain: "and raining",
  snow: "and snowing",
};

const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=45.50&longitude=-73.57&current=temperature_2m,weather_code&timezone=America%2FToronto";

/** Montréal's current weather, refreshed every 15 minutes; null until it loads or if it fails. */
export function useMontrealWeather(): Weather | null {
  const [weather, setWeather] = useState<Weather | null>(null);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch(URL);
        if (!res.ok) return;
        const { current } = (await res.json()) as { current: { temperature_2m: number; weather_code: number } };
        const kind = kindFor(current.weather_code);
        const tempC = Math.round(current.temperature_2m);
        if (alive) setWeather({ kind, tempC, line: `Right now it's ${tempC}°C ${WORDS[kind]} out there.`, short: `${tempC}°C ${WORDS[kind]} in Montréal` });
      } catch {
        // the window just falls back to the season
      }
    };
    void load();
    const id = setInterval(load, 15 * 60 * 1000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);
  return weather;
}
