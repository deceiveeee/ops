"use client";

import type { ReactNode } from "react";
import { useIntroCheck } from "./useIntroProgress";
import { Feedback } from "./shared";
import { cn } from "@/lib/utils";

export type MiniCheckChoice = { id: string; label: string };

export default function MiniCheck({
  draftKey = "mini",
  question,
  choices,
  correctId,
  feedback,
}: {
  draftKey?: string;
  question: ReactNode;
  choices: MiniCheckChoice[];
  correctId: string;
  feedback: ReactNode;
}) {
  const { answers, choose } = useIntroCheck("mini-v1", [
    { id: draftKey, options: choices.map((c) => c.id), correctId },
  ]);
  const picked = answers[draftKey] ?? null;
  const answered = picked !== null;
  const correct = picked === correctId;

  return (
    <div className="ops-interactive-frame p-5">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center rounded-full border border-accent-cyan/40 bg-accent-cyan/10 px-2.5 py-1 font-sans text-[12px] tracking-[0.01em] text-accent-cyan">
          Check
        </span>
        <span className="ops-caption text-[11px] text-slate-500">
          Mini-check
        </span>
      </div>
      <p className="ops-body-strong mt-3 text-[16px] text-slate-50">
        {question}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {choices.map((c) => {
          const isPicked = picked === c.id;
          const isCorrect = c.id === correctId;
          return (
            <button
              key={c.id}
              type="button"
              disabled={correct}
              onClick={() => choose(draftKey, c.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50 disabled:cursor-default",
                !correct && !isPicked &&
                  "border-white/20 text-slate-100 hover:border-accent-cyan hover:text-accent-cyan",
                correct &&
                  isCorrect &&
                  "border-accent-green bg-accent-green/15 text-accent-green",
                answered &&
                  isPicked &&
                  !isCorrect &&
                  "border-accent-red bg-accent-red/15 text-accent-red",
                correct &&
                  !isPicked &&
                  !isCorrect &&
                  "border-white/10 text-slate-500",
              )}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      {answered && (
        <Feedback status={correct ? "correct" : "incorrect"}>
          {correct
            ? feedback
            : "Not quite. Re-read the section, then try again."}
        </Feedback>
      )}
    </div>
  );
}
