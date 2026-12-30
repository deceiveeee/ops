import { useEffect, useRef } from "react";
import { puzzleCoin } from "./puzzleCoin";

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function remaining(progress: number) {
  const t = clamp(progress);
  return 1 - t * t * (3 - 2 * t);
}

// Both films contain 30 poses per second. Only the scroll position advances them.
// The original still shows the assembled disc, but the closed report.
function scrub(film: HTMLVideoElement, src: string, lastFrame: number, still: "start" | "end") {
  const stillFrame = still === "start" ? 0 : lastFrame;
  let target = 0;
  let requested = 0;

  const showStill = () => film.removeAttribute("data-ready");
  const seek = () => {
    // Allow one decode per film at a time and skip frames passed during fast scrolls.
    if (film.error || film.seeking || film.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
    if (target !== stillFrame && Math.abs(requested - target) < 8) {
      const pose = target === lastFrame && requested === target ? "end" : "moving";
      if (film.dataset.ready !== pose) film.dataset.ready = pose;
    }
    if (requested !== target) {
      requested = target;
      film.currentTime = (target + 0.25) / 30;
    }
  };

  film.addEventListener("error", showStill);
  film.addEventListener("loadeddata", seek);
  film.addEventListener("seeked", seek);

  return {
    update(top: number, progress: number) {
      if (!film.hasAttribute("src")) {
        if (top > 1.55 || top < -1.4) return;
        film.src = src;
      }
      const frame = Math.round(lastFrame * clamp(progress));
      if (target === frame) return;
      target = frame;
      if (frame === stillFrame) showStill();
      seek();
    },
    dispose() {
      film.removeEventListener("error", showStill);
      film.removeEventListener("loadeddata", seek);
      film.removeEventListener("seeked", seek);
      showStill();
      if (film.hasAttribute("src")) {
        film.removeAttribute("src");
        film.load();
      }
    },
  };
}

export default function useCoverMotion() {
  const books = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLVideoElement>(null);
  const report = useRef<HTMLVideoElement>(null);
  const coin = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const pair = books.current;
    const metal = disc.current;
    const cover = report.current;
    const token = coin.current;
    const puzzle = token?.closest("section");
    const courses = pair?.closest("section");
    const studio = metal?.closest("section");
    const reports = cover?.closest("section");
    if (!pair || !metal || !cover || !courses || !studio || !reports || !token || !puzzle) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;

    const sync = () => {
      if (!motion.matches) {
        stop?.();
        stop = undefined;
        return;
      }

      const assembly = scrub(metal, "/brand/atlas/portfolio-turn.mp4", 96, "end");
      const turn = scrub(cover, "/brand/atlas/report-open.mp4", 120, "start");
      const reveal = puzzleCoin(token);
      let tick = 0;
      let previous = -1;

      const draw = () => {
        tick = 0;
        // Measure the spreads independently of the moving illustrations.
        const height = window.innerHeight;
        const courseTop = courses.getBoundingClientRect().top / height;
        const studioTop = studio.getBoundingClientRect().top / height;
        const reportTop = reports.getBoundingClientRect().top / height;
        const last = puzzle.getBoundingClientRect();
        const remainingScroll = document.documentElement.scrollHeight - height - window.scrollY;

        const progress = clamp((0.56 - courseTop) / 0.48);
        if (progress !== previous) {
          previous = progress;
          pair.style.setProperty("--finance-offset", String(remaining(progress / 0.88)));
          pair.style.setProperty("--investment-offset", String(remaining((progress - 0.12) / 0.88)));
        }
        assembly.update(studioTop, (0.55 - studioTop) / 0.49);
        turn.update(reportTop, (0.53 - reportTop) / 0.45);

        // At the bottom of the page this section may never reach the top of the viewport.
        const visible = height - last.top;
        const finish = Math.min(visible + remainingScroll - 0.05 * height, last.height * 1.19, height * 0.9);
        const travel = Math.min(last.height * 0.62, height * 0.42);
        if (last.top < height * 1.45) reveal.update(clamp(1 + (visible - finish) / travel));
      };

      const schedule = () => {
        if (!tick) tick = requestAnimationFrame(draw);
      };

      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      draw();
      stop = () => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(tick);
        pair.style.removeProperty("--finance-offset");
        pair.style.removeProperty("--investment-offset");
        assembly.dispose();
        turn.dispose();
        reveal.dispose();
      };
    };

    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return { books, disc, report, coin };
}
