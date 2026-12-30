"use client";

import Link from "next/link";
import MarketWaves from "@/components/layout/MarketWaves";
import { Film } from "@/components/layout/AmbientFilm";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import InvestmentHorizon from "./InvestmentHorizon";
import styles from "./cinema.module.css";

const scenes = [
  {
    id: "coast", name: "Learn",
    title: <>Learn to <em>invest.</em></>,
    description: "Study real companies and build a practice portfolio.",
    action: "Find my starting point", href: "/start",
  },
  {
    id: "sapphire", name: "Research",
    title: <>Think like<br />an investor<span>.</span></>,
    description: "Can you name a company from six clues in its annual report?",
    action: "Play the puzzle", href: "/daily",
  },
  {
    id: "strata", name: "Build",
    title: <>Build your<br /><em>portfolio.</em></>,
    description: "Set a goal, choose investments and see how they fit together.",
    action: "Make a plan", href: "/plan",
  },
] as const;

export default function Cinema({ initialScene, editorial = false }: { initialScene?: string; editorial?: boolean }) {
  const [index, setIndex] = useState(() => Math.max(0, scenes.findIndex(s => s.id === initialScene)));
  const [preference, setPreference] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [immersive, setImmersive] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const zoom = useRef<HTMLButtonElement>(null);
  const scene = scenes[index];
  const cover = editorial && scene.id === "coast";

  useEffect(() => {
    function leaveFilm() {
      if (!document.fullscreenElement) setImmersive(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") leaveFilm();
    }
    document.addEventListener("fullscreenchange", leaveFilm);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("fullscreenchange", leaveFilm);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  function togglePlayback() {
    const film = stage.current?.querySelector("video");
    if (!film) return;
    const shouldPlay = film.paused;
    setPreference(shouldPlay);
    // Keep the play call within the tap for browsers with autoplay policies.
    if (shouldPlay) void film.play().catch(() => setPlaying(false));
    else film.pause();
  }

  function toggleFilm() {
    zoom.current?.focus({ preventScroll: true });
    if (immersive) {
      if (document.fullscreenElement === stage.current) void document.exitFullscreen().catch(() => {});
      setImmersive(false);
    } else {
      // The in-page view also works where native fullscreen isn't available.
      setImmersive(true);
      stage.current?.requestFullscreen?.().catch(() => {});
    }
  }

  function select(next: number) {
    if (index === next) return;
    const url = new URL(window.location.href);
    url.searchParams.set("scene", scenes[next].id);
    url.hash = "";
    window.history.replaceState(null, "", url);
    const update = () => {
      setIndex(next);
      setPlaying(false);
      stage.current?.style.removeProperty("--played");
    };
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => flushSync(update));
    } else {
      update();
    }
  }

  return (
    <section ref={stage} data-cover={cover || undefined} className={styles.stage} data-scene={scene.id} data-immersive={immersive || undefined}
      aria-label="Investing Studio" aria-roledescription={cover ? undefined : "slideshow"}>
      <Film showProgress={!cover} className={styles.film} key={scene.id} id={scene.id} playing={preference} onChange={setPlaying} />
      <div className={styles.copy} aria-live="polite" aria-atomic="true">
        <div key={scene.id}>
          {!cover && scene.id === "coast" && <MarketWaves className={styles.emblem} />}
          <p className={styles.title}>{scene.title}</p>
          {!cover && <p className={styles.description}>{scene.description}</p>}
          <Link href={scene.href} className={styles.action}>
            {cover ? <><span className={styles.guideFull}>{scene.action}</span><span className={styles.guideShort}>Start here</span></> : scene.action}
            {!cover && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>}
          </Link>
          {cover && <Link href="#explore" className={styles.browse}>Courses <span aria-hidden="true">↓</span></Link>}
        </div>
      </div>
      {!cover && scene.id === "coast" && <InvestmentHorizon />}
      <div className={styles.bar}>
        {!cover && <>
          <div className={styles.choices} role="group" aria-label="Investing Studio activities"
            onKeyDown={event => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              const next = (index + (event.key === "ArrowLeft" ? -1 : 1) + scenes.length) % scenes.length;
              event.currentTarget.querySelectorAll("button")[next].focus();
              select(next);
            }}>
            {scenes.map((s, n) => (
              <button type="button" key={s.id} aria-pressed={index === n} onClick={() => select(n)}>
                <span aria-hidden="true">0{n + 1}</span> {s.name}
              </button>
            ))}
          </div>
          <a href="#explore" aria-label="Scroll to Investing Studio" className={styles.down}>
            <svg width="26" height="32" viewBox="0 0 26 32" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <path d="M13 3v25M4 19l9 9 9-9" />
            </svg>
          </a>
        </>}
        <div className={styles.controls}>
          <button type="button" aria-label={playing ? "Pause film" : "Play film"} className={styles.play}
            onClick={togglePlayback}>
            <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
              <circle cx="23" cy="23" r="21" stroke="currentColor" opacity=".4" />
              <circle cx="23" cy="23" r="21" stroke="currentColor" strokeWidth="1.8" transform="rotate(-90 23 23)" pathLength="1" strokeDasharray="1" />
              <path fill="currentColor" d={playing ? "M18.8 17h2.6v12h-2.6zm5.8 0h2.6v12h-2.6z" : "M19 16.5 30 23l-11 6.5z"} />
            </svg>
          </button>
          <button type="button" ref={zoom} onClick={toggleFilm} aria-label={immersive ? "Exit full screen" : "View film full screen"}>
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true">
              <path d={immersive ? "M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3" : "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"} />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
