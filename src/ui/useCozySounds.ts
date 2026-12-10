import { useCallback, useEffect, useRef, useState } from "react";

/** Seconds of looping noise: soft wind outside, or crackle from a record. */
function noiseBuffer(ctx: AudioContext, kind: "wind" | "crackle"): AudioBuffer {
  const seconds = 4;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    if (kind === "wind") {
      // brown noise: integrated white noise, kept in range
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      data[i] = last * 3.5;
    } else {
      data[i] = Math.random() < 0.0004 ? (Math.random() * 2 - 1) * 0.9 : 0;
    }
  }
  return buffer;
}

/** Wind and vinyl crackle made in the browser, off until the visitor asks. */
export function useCozySounds(): { on: boolean; toggle: () => void } {
  const [on, setOn] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const master = useRef<GainNode | null>(null);

  const start = useCallback(() => {
    if (!ctx.current) {
      const ac = new AudioContext();
      const out = ac.createGain();
      out.gain.value = 0;
      out.connect(ac.destination);

      const wind = ac.createBufferSource();
      wind.buffer = noiseBuffer(ac, "wind");
      wind.loop = true;
      const low = ac.createBiquadFilter();
      low.type = "lowpass";
      low.frequency.value = 420;
      const windGain = ac.createGain();
      windGain.gain.value = 0.5;
      wind.connect(low).connect(windGain).connect(out);

      const crackle = ac.createBufferSource();
      crackle.buffer = noiseBuffer(ac, "crackle");
      crackle.loop = true;
      const high = ac.createBiquadFilter();
      high.type = "highpass";
      high.frequency.value = 1800;
      const crackleGain = ac.createGain();
      crackleGain.gain.value = 0.35;
      crackle.connect(high).connect(crackleGain).connect(out);

      wind.start();
      crackle.start();
      ctx.current = ac;
      master.current = out;
    }
    void ctx.current.resume();
    master.current!.gain.setTargetAtTime(0.25, ctx.current.currentTime, 0.6);
  }, []);

  const stop = useCallback(() => {
    if (!ctx.current || !master.current) return;
    master.current.gain.setTargetAtTime(0, ctx.current.currentTime, 0.3);
  }, []);

  const toggle = useCallback(() => {
    setOn((was) => {
      const next = !was;
      if (next) start();
      else stop();
      return next;
    });
  }, [start, stop]);

  useEffect(() => () => void ctx.current?.close(), []);

  return { on, toggle };
}
