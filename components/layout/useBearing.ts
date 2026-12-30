"use client";

import { useSpring } from "motion/react";
import { useEffect } from "react";

// Both the course compass and the studio selector take the shorter arc.
export function useBearing(target: number) {
  const angle = useSpring(-20, { stiffness: 126, damping: 18, mass: 1, restDelta: .04, restSpeed: .1 });
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const point = () => {
      if (reduce?.matches) {
        angle.jump(target);
        return;
      }
      // Keep the spring's velocity when a different answer interrupts a turn.
      const nearest = target + 360 * Math.round((angle.get() - target) / 360);
      angle.set(nearest);
    };
    point();
    reduce?.addEventListener("change", point);
    return () => reduce?.removeEventListener("change", point);
  }, [angle, target]);
  return angle;
}
