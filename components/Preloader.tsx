"use client";

import { useEffect, useRef, useState } from "react";
import { Bolt } from "./Logo";

const KEY = "o3-preloaded";
const MIN_MS = 1400; // always show long enough to read
const MAX_MS = 7000; // never hold the page hostage on a slow connection

/**
 * Full-screen intro that waits for the hero video to buffer, then lifts
 * away to reveal it playing. Shown once per browser session.
 */
export function Preloader({ videoSelector = "video[data-hero]" }: { videoSelector?: string }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const target = useRef(0);
  const shown = useRef(0);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("preloaded")) {
      setGone(true);
      return;
    }
    html.style.overflow = "hidden";

    const video = document.querySelector<HTMLVideoElement>(videoSelector);
    const start = performance.now();
    let ready = false;
    let raf = 0;
    let finished = false;

    const markReady = () => (ready = true);
    const onProgress = () => {
      if (!video || !video.duration || !video.buffered.length) return;
      const pct = (video.buffered.end(video.buffered.length - 1) / video.duration) * 100;
      target.current = Math.max(target.current, Math.min(95, pct));
    };

    if (video) {
      video.pause();
      if (video.readyState >= 3) ready = true;
      video.addEventListener("canplaythrough", markReady);
      video.addEventListener("progress", onProgress);
      video.addEventListener("error", markReady);
    } else {
      ready = true;
    }

    const finish = () => {
      if (finished) return;
      finished = true;
      video?.play().catch(() => {});
      setLeaving(true);
      html.classList.remove("preloader-active");
      html.style.overflow = "";
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      setTimeout(() => setGone(true), 1100);
    };

    const tick = (now: number) => {
      const t = now - start;
      // eased "fake" progress keeps the counter moving while bytes arrive
      const eased = 85 * (1 - Math.exp(-t / 1600));
      target.current = Math.max(target.current, eased);
      if ((ready && t > MIN_MS) || t > MAX_MS) target.current = 100;

      shown.current += (target.current - shown.current) * 0.12;
      if (target.current === 100 && shown.current > 99.4) shown.current = 100;
      setCount(Math.floor(shown.current));

      if (shown.current >= 100) {
        setTimeout(finish, 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      video?.removeEventListener("canplaythrough", markReady);
      video?.removeEventListener("progress", onProgress);
      video?.removeEventListener("error", markReady);
      html.style.overflow = "";
      html.classList.remove("preloader-active");
    };
  }, [videoSelector]);

  if (gone) return null;

  return (
    <>
      {/* Runs during HTML parsing, before first paint: skip the intro on repeat visits
          and hold the hero animations until the curtain lifts. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{document.documentElement.classList.add(sessionStorage.getItem("${KEY}")?"preloaded":"preloader-active")}catch(e){}`,
        }}
      />
      <div
        className={`preloader fixed inset-0 z-[90] flex flex-col bg-ink text-cream transition-[clip-path] duration-[1000ms] ease-[cubic-bezier(.76,0,.24,1)] ${
          leaving ? "[clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0_0_0_0)]"
        }`}
        aria-hidden="true"
      >
        <div className="gutter flex h-24 items-end justify-between pb-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-cream/60">
          <span>O3 Steez</span>
          <span>The street film</span>
        </div>

        <div className={`flex flex-1 flex-col items-center justify-center gap-6 transition duration-700 ${leaving ? "-translate-y-10 opacity-0" : ""}`}>
          <div className="relative grid size-24 place-items-center md:size-28">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="1.5" />
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="var(--color-steez)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={301.6}
                strokeDashoffset={301.6 * (1 - count / 100)}
              />
            </svg>
            <span className="grid size-[70%] place-items-center rounded-full bg-cream">
              <Bolt className="size-[60%] animate-pulse text-steez" />
            </span>
          </div>
          <p className="font-display text-3xl italic md:text-4xl">Always Stay Steezy</p>
        </div>

        <div className={`gutter flex items-end justify-between pb-6 transition duration-700 ${leaving ? "opacity-0" : ""}`}>
          <span className="max-w-[12rem] font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.18em] text-cream/60">
            Loading the drop
            <br />
            Built for impact
          </span>
          <span className="font-display text-[22vw] leading-[0.75] tabular-nums md:text-[11vw]">
            {String(count).padStart(3, "0")}
          </span>
        </div>
        <div className="h-[3px] bg-cream/10">
          <div className="h-full bg-steez" style={{ width: `${count}%` }} />
        </div>
      </div>
    </>
  );
}
