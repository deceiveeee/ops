"use client";

import { useEffect, useRef } from "react";

const films = { allocation: "portfolio-turn", report: "report-open" };

// These two short studies have a still image underneath them. Let the object
// settle on the actual last frame, without looping while the user works.
export default function StudioObject({ name }: { name: keyof typeof films }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const film = ref.current;
    if (!film) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!film || film.ended) return;
      if (reduce.matches || !visible || document.hidden) {
        film.pause();
        return;
      }
      if (!film.hasAttribute("src")) film.src = "/brand/atlas/" + films[name] + ".mp4";
      void film.play().catch(() => { /* Keep the still if playback is blocked. */ });
    }
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      sync();
    }, { threshold: .35 });
    watcher.observe(film);
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      watcher.disconnect();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      film.pause();
    };
  }, [name]);

  return (
    <div aria-hidden="true" className="studio-object" data-study={name}>
      <video ref={ref} muted playsInline disablePictureInPicture preload="none"
        onPlaying={e => e.currentTarget.setAttribute("data-started", "")}
        onError={e => e.currentTarget.removeAttribute("data-started")} />
    </div>
  );
}
