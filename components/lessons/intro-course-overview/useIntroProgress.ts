"use client";

import { useEffect, useRef } from "react";
import { useQuizDraft } from "@/lib/progress/quiz";
import { useOptionalProgressStore } from "@/lib/progress/store";
import { MODULE1_LESSONS, MODULE_OBJECTIVES } from "./lessonContent";

const MODULE_KEY = "ops-m1-completion-v1";

// An objective can require more than one activity in the same lesson.
// The lesson route scopes the draft, including objectives shared across lessons.
const ACTIVITIES = {
  1: { lens: 0, participants: 1, decisions: 2 },
  2: { auction: 3, accounting: 3, stockflow: 4 },
  3: { cashflows: 0, builder: 0 },
  4: { timing: 5, principles: 6 },
  5: { diagnostic: 6 },
} as const;

export function useIntroProgress<L extends keyof typeof ACTIVITIES>(lesson: L) {
  const completion = useOptionalProgressStore();
  const { values, save } = useQuizDraft("intro-v1");
  const slug = MODULE1_LESSONS[lesson - 1].slug;
  const activities = Object.entries(ACTIVITIES[lesson]);
  const objectives = Array.from(new Set(activities.map(([, index]) => index)));
  const finished = completion?.isComplete(MODULE_KEY, slug) ?? false;
  const visited = (key: string) =>
    values[`gate-${key}`]?.length === 1 && values[`gate-${key}`][0] === 1;
  const covered = MODULE_OBJECTIVES.map((_, index) => {
    const required = activities.filter(([, objective]) => objective === index);
    return required.length > 0 && (finished || required.every(([key]) => visited(key)));
  });
  const allDone = activities.length > 0 && activities.every(([key]) => visited(key));

  useEffect(() => {
    if (completion?.ready && !finished && allDone) completion.markComplete(MODULE_KEY, slug);
  }, [allDone, completion, finished, slug]);

  const mark = (key: keyof (typeof ACTIVITIES)[L] & string) => {
    if (!finished && !visited(key)) save(`gate-${key}`, [1]);
  };

  return { covered, objectives, mark };
}

type Check = {
  id: string;
  options: readonly string[];
  correctId: string;
};

/** Only the selected option index is a draft. Regrade it against the current answer key. */
export function useIntroCheck(
  activity: string,
  questions: readonly Check[],
  onComplete?: () => void,
) {
  const { values, save } = useQuizDraft(activity);
  const answers: Record<string, string> = {};
  for (const q of questions) {
    const result = values[q.id];
    if (result?.length !== 1 || !Number.isInteger(result[0])) continue;
    const choice = q.options[result[0]];
    if (choice !== undefined) answers[q.id] = choice;
  }

  const done = questions.length > 0 && questions.every((q) => answers[q.id] === q.correctId);
  // Two devices can supply the final correct choices on separate questions.
  // Reconcile that milestone on restore without counting a partial attempt.
  const notified = useRef(false);
  useEffect(() => {
    if (done && !notified.current) onComplete?.();
    notified.current = done;
  }, [done, onComplete]);

  const choose = (id: string, choice: string) => {
    const q = questions.find((item) => item.id === id);
    if (!q || answers[id] === q.correctId) return;
    const index = q.options.indexOf(choice);
    if (index >= 0) save(id, [index]);
  };

  return { answers, choose, done };
}
