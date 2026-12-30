"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./homepage.module.css";

/** Use the existing plot coordinates, including all the months between the three labels. */
function traceRate(graphic: Element) {
  const line = graphic.querySelector<SVGPolylineElement>(".rate-history-line");
  const box = line?.ownerSVGElement?.viewBox.baseVal;
  if (!line || !box || !line.points.length || !line.animate) return;

  const frames = Array.from(line.points, ({ x, y }) => ({
    left: 100 * (x - box.x) / box.width,
    top: 100 * (y - box.y) / box.height,
  }));
  const tip = document.createElement("span");
  tip.className = styles.rateTip;
  tip.setAttribute("aria-hidden", "true");
  graphic.append(tip);

  const timing = { duration: 1750, easing: "linear" };
  const reveal = frames.map(({ left }) => ({ clipPath: `inset(0 ${100 - left}% 0 0) view-box` }));
  const animations = [...graphic.querySelectorAll(".rate-history-line, .rate-history-area")]
    .map((shape) => shape.animate(reveal, timing));
  const travel = tip.animate(frames.map(({ left, top }) => ({
    left: `${left}%`, top: `${top}%`,
  })), timing);
  travel.onfinish = () => tip.remove();
  return () => {
    travel.cancel();
    tip.remove();
    animations.forEach((animation) => animation.cancel());
  };
}

/** Observe small visual details once. All copy and controls stay in the server-rendered page. */
export default function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = root.current;
    if (!page) return;

    // The plot stretches to its container. Keep its three marks round like the moving dot.
    const plot = page.querySelector<SVGSVGElement>(".rate-history-plot");
    const size = plot && "ResizeObserver" in window ? new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const box = plot.viewBox.baseVal;
      if (width && height) plot.style.setProperty("--dot-aspect", String((height * box.width) / (width * box.height)));
    }) : null;
    if (plot) size?.observe(plot);
    const disconnectSize = () => size?.disconnect();
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || !("IntersectionObserver" in window)) return disconnectSize;

    const graphic = page.querySelector(".rate-history-graphic");
    // Keep a light outline visible until the plot comes into view, even during slow scrolling.
    if (graphic && graphic.getBoundingClientRect().top >= window.innerHeight) {
      graphic.setAttribute("data-pending", "");
    }

    let stopTrace: (() => void) | undefined;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (!isIntersecting || !motion.matches) continue;
        if (target === graphic && intersectionRatio < 0.68) continue;
        observer.unobserve(target);
        target.removeAttribute("data-pending");
        target.setAttribute("data-arrived", "");
        if (target === graphic) stopTrace = traceRate(target);
      }
    }, { threshold: [0, 0.68] });

    const selector = [`.${styles.tryTag}`, ".rate-history-graphic", `.${styles.entryNum}`, `.${styles.rider}`].join(",");
    page.querySelectorAll(selector).forEach((el) => observer.observe(el));
    function stop() {
      observer.disconnect();
      graphic?.removeAttribute("data-pending");
      stopTrace?.();
      motion.removeEventListener("change", stop);
    }
    motion.addEventListener("change", stop);
    return () => {
      disconnectSize();
      stop();
    };
  }, []);

  return <div ref={root} className={styles.home} data-home-motion>{children}</div>;
}
