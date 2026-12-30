"use client";

import { useEffect, useRef } from "react";
import { puzzleCoin } from "@/components/marketing/puzzleCoin";
import { CLUE_COUNT } from "@/lib/daily-puzzle/game";

// This illustration is driven by the public clue count only. It never
// receives the answer or guesses, including for a restored puzzle.
export default function ClueMedal({ shown = CLUE_COUNT }: { shown?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const painter = useRef<ReturnType<typeof puzzleCoin>>();
  const position = useRef(0);
  useEffect(() => {
    if (!canvas.current) return;
    const coin = puzzleCoin(canvas.current, "clues");
    painter.current = coin;
    return () => coin.dispose();
  }, []);

  useEffect(() => {
    const coin = painter.current;
    if (!coin) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const from = position.current;
    const to = shown / CLUE_COUNT;
    const duration = Math.max(600, Math.abs(to - from) * 1820);
    let start: number | undefined;
    let id = 0;
    const paint = (value: number) => {
      position.current = value;
      coin.update(value);
    };
    const finish = () => {
      cancelAnimationFrame(id);
      paint(to);
    };
    function advance(now: number) {
      start ??= now;
      const t = Math.min(1, (now - start) / duration);
      paint(from + (to - from) * t);
      if (t < 1) id = requestAnimationFrame(advance);
    }
    if (reduced.matches || from === to) finish();
    else id = requestAnimationFrame(advance);
    reduced.addEventListener("change", finish);
    return () => {
      cancelAnimationFrame(id);
      reduced.removeEventListener("change", finish);
    };
  }, [shown]);

  return <canvas className="clue-medal" width="1240" height="1240" data-shown={shown} ref={canvas} aria-hidden="true" />;
}
