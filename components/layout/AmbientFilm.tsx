"use client";

import { useEffect, useRef, useState } from "react";

type FilmName = "coast" | "sapphire" | "strata" | "passage" | "tide";

export function Film({ id, playing, onChange, className, showProgress = false }: {
  id: FilmName;
  className: string;
  showProgress?: boolean;
  playing: boolean | null;
  onChange: (value: boolean) => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const src = (["sapphire", "coast", "strata"].includes(id) ? "/brand/cinema/" : "/brand/atlas/") + id;

  // Load only the selected film. A poster is the entire experience until
  // someone with reduced motion explicitly asks for playback.
  useEffect(() => {
    const film = video.current;
    if (!film) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rect = film.getBoundingClientRect();
    let inView = rect.bottom > 0 && rect.top < window.innerHeight;
    const sync = () => {
      if (!(playing ?? !reduce.matches) || !inView || document.hidden) {
        film.pause();
        return;
      }
      film.muted = true;
      film.play().catch(() => {
        if (film.isConnected && film.paused) onChange(false);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .01;
      sync();
    }, { threshold: .01 });
    observer.observe(film);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, [id, playing, onChange]);

  return (
    <video
      ref={video}
      className={className}
      poster={src + ".jpg"}
      src={src + ".mp4"}
      preload="none" playsInline muted loop disablePictureInPicture
      aria-hidden="true"
      onPlaying={() => onChange(true)}
      onPause={() => onChange(false)}
      onTimeUpdate={({ currentTarget: v }) => {
        if (showProgress && v.duration) v.parentElement?.style.setProperty("--played", String(v.currentTime / v.duration));
      }}
    />
  );
}

export default function AmbientFilm({ name }: { name: FilmName }) {
  const [playing, setPlaying] = useState(false);
  const [preference, setPreference] = useState<boolean | null>(null);
  const root = useRef<HTMLDivElement>(null);

  function toggle() {
    const v = root.current?.querySelector("video");
    if (!v) return;
    setPreference(v.paused);
    if (v.paused) void v.play().catch(() => setPlaying(false));
    else v.pause();
  }

  return (
    <div ref={root} className="ambient" data-film={name}>
      <Film className="ambient-frame" id={name} playing={preference} onChange={setPlaying} />
      <button className="ambient-control" type="button" aria-label={playing ? "Pause film" : "Play film"} onClick={toggle}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M4 2h2.5v12H4zM9.5 2H12v12H9.5z" : "M4 1l10 7-10 7z"} />
        </svg>
      </button>
    </div>
  );
}
