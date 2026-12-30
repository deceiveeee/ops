"use client";

import { useEffect, useRef } from "react";
import styles from "./courses-list.module.css";

/** Touch screens have no hover. Let the pose peek out once when its number comes into view. */
export default function CourseBadge({ number }: { number: number }) {
  const badge = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = badge.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const touch = window.matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)");
    if (!touch.matches) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.85) return;
      observer.disconnect();
      if (!touch.matches) return;
      el.dataset.peek = "";
      timer = window.setTimeout(() => el.removeAttribute("data-peek"), 1400);
    }, { threshold: 0.85 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <span ref={badge} className={styles.num} aria-hidden="true">
      <span>{number}</span>
    </span>
  );
}
