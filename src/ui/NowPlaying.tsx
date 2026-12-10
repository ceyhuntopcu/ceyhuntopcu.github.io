import { useEffect, useState } from "react";

interface Track {
  title: string;
  artist: string;
  playing: boolean;
}

/** What's on the turntable, from Last.fm. Renders nothing until there's a track. */
export function NowPlaying() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/now-playing")
        .then((r) => (r.status === 200 ? (r.json() as Promise<Track>) : null))
        .then((t) => alive && setTrack(t))
        .catch(() => undefined);
    void load();
    const tick = window.setInterval(load, 60_000);
    return () => {
      alive = false;
      window.clearInterval(tick);
    };
  }, []);

  if (!track) return null;

  return (
    <div className="flex items-center gap-3.5 rounded-2xl bg-bark px-4 py-3">
      <div className={`grid size-[42px] shrink-0 place-items-center rounded-full border-[7px] border-[#2a2420] bg-[#141010] ${track.playing ? "animate-[spin_3s_linear_infinite]" : ""}`}>
        <span className="size-2.5 rounded-full bg-[#e8c27a]" />
      </div>
      <div className="min-w-0">
        <p className="font-hand text-lg leading-tight text-mocha">{track.playing ? "on the turntable" : "last on the turntable"}</p>
        <p className="truncate text-[14.5px] font-extrabold">
          {track.title} · {track.artist}
        </p>
      </div>
    </div>
  );
}
