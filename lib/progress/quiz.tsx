"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Quizzes } from "./snapshot";

export const DraftContext = createContext<{
  quizzes: Quizzes;
  account: string | null;
  update: (slug: string, change: boolean | Record<string, number[]>) => void;
} | null>(null);
const Lesson = createContext("");

export function QuizLesson({ slug, children }: { slug: string; children: ReactNode }) {
  const drafts = useContext(DraftContext);
  return <Lesson.Provider key={drafts?.account ?? "guest"} value={slug}>{children}</Lesson.Provider>;
}

/** Only indices of predefined choices and activity checkpoints are eligible. */
export function useQuizDraft(activity: string) {
  const slug = useContext(Lesson);
  const drafts = useContext(DraftContext);
  const [local, setLocal] = useState<Record<string, number[]>>({});
  const prefix = activity + ":";
  const fields = drafts?.quizzes[slug]?.fields;
  const values = !slug || !drafts ? local : Object.fromEntries(
    Object.entries(fields ?? {}).filter(([key, field]) => key.startsWith(prefix) && field.picks.length)
      .map(([key, field]) => [key.slice(prefix.length), field.picks]),
  ) as Record<string, number[]>;
  const save = (key: string, value: number[]) => {
    if (drafts && slug) drafts.update(slug, { [prefix + key]: value });
    else setLocal(old => ({ ...old, [key]: value }));
  };
  const clear = () => {
    if (drafts && slug) drafts.update(slug, Object.fromEntries(
      Object.keys(values).map(key => [prefix + key, []]),
    ));
    else setLocal({});
  };
  return { values, save, clear };
}

export function QuizSyncOption() {
  const slug = useContext(Lesson);
  const drafts = useContext(DraftContext);
  if (!slug || !drafts) return null;
  const checked = !!drafts.quizzes[slug]?.permission?.enabled;
  return (
    <div className="mt-5 border-t border-current/15 pt-4 text-sm">
      <label className="inline-flex cursor-pointer items-center gap-2 font-medium">
        <input
          type="checkbox"
          className="size-4 accent-current"
          checked={checked}
          onChange={event => drafts.update(slug, event.currentTarget.checked)}
        />
        Sync quiz progress
      </label>
      <p className="mt-1 max-w-prose text-[13px] leading-5 opacity-80">
        {drafts.account
          ? "Save supported choices and checkpoints for this lesson across devices. Turn off to remove the cloud copy when synced."
          : "When you sign in, carry this lesson’s supported choices and checkpoints to your other devices."}
        {" "}Typed answers aren’t synced. Finish them before leaving this page.
      </p>
    </div>
  );
}
