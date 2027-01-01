import { unionDocs, type ProgressDoc } from "./merge";

// Only short lesson IDs, numeric option positions and completion flags belong
// here. Never pass arbitrary localStorage, notes or text inputs to Supabase.
type Selection = { at: number; picks: number[]; shared: boolean };
type Quiz = {
  permission?: { at: number; enabled: boolean };
  fields: Record<string, Selection>;
};
export type Quizzes = Record<string, Quiz>;
export type Snapshot = { completion: ProgressDoc; quizzes: Quizzes };
export const moduleKey = /^ops-(?:m[1-9]\d?|if)-completion-v\d+$/;
const slugKey = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const fieldKey = /^[a-z0-9_-]{1,48}:[a-z0-9_-]{1,48}$/i;
const record = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
const timestamp = (v: unknown): v is number =>
  typeof v === "number" && Number.isSafeInteger(v) && v > 0 && v < 8640000000000000;

export function readQuizzes(raw: unknown): Quizzes {
  const result: Quizzes = {};
  if (!record(raw)) return result;
  for (const [slug, item] of Object.entries(raw)) {
    if (!slugKey.test(slug) || slug === "constructor" || slug.length > 128 || !record(item)) continue;
    const quiz: Quiz = { fields: {} };
    const p = item.permission;
    if (record(p) && timestamp(p.at) && typeof p.enabled === "boolean") {
      quiz.permission = { at: p.at, enabled: p.enabled };
    }
    if (record(item.fields)) {
      for (const [key, f] of Object.entries(item.fields)) {
        if (!fieldKey.test(key) || !record(f) || !timestamp(f.at) || !Array.isArray(f.picks)) continue;
        if (f.picks.length > 32 || !f.picks.every(n => Number.isInteger(n) && n >= 0 && n < 256)) continue;
        quiz.fields[key] = { at: f.at, picks: f.picks, shared: f.shared === true };
      }
    }
    result[slug] = quiz;
  }
  return result;
}

export function decode(raw: unknown): Snapshot {
  const completion: ProgressDoc = {};
  if (!record(raw)) return { completion, quizzes: {} };
  for (const [key, flags] of Object.entries(raw)) {
    if (!moduleKey.test(key) || !record(flags)) continue;
    completion[key] = Object.fromEntries(Object.entries(flags).filter(
      ([slug, value]) => value === true && slug.length <= 180 && slugKey.test(slug) && slug !== "constructor",
    ).map(([slug]) => [slug, true]));
  }
  return { completion, quizzes: readQuizzes(raw.quiz_v1) };
}

export function merge(a: Snapshot, b: Snapshot): Snapshot {
  const quizzes = { ...a.quizzes };
  for (const [slug, remote] of Object.entries(b.quizzes)) {
    const local = quizzes[slug];
    if (!local) { quizzes[slug] = remote; continue; }
    const permission = (remote.permission?.at ?? 0) > (local.permission?.at ?? 0)
      ? remote.permission : local.permission;
    const fields = { ...local.fields };
    for (const [key, field] of Object.entries(remote.fields)) {
      if (!fields[key] || field.at > fields[key].at) fields[key] = field;
    }
    quizzes[slug] = { permission, fields };
  }
  return { completion: unionDocs(a.completion, b.completion), quizzes };
}

export function forCloud(state: Snapshot) {
  const quizzes: Quizzes = {};
  for (const [slug, { permission, fields }] of Object.entries(state.quizzes)) {
    if (!permission) continue;
    // An explicit opt-out replaces the cloud copy with a dated marker. Unlike
    // deleting the key, this prevents an offline device restoring old answers.
    quizzes[slug] = {
      permission,
      fields: permission.enabled
        ? Object.fromEntries(Object.entries(fields).filter(([, field]) => field.shared && field.at >= permission.at))
        : {},
    };
  }
  return Object.keys(quizzes).length ? { ...state.completion, quiz_v1: quizzes } : state.completion;
}

export function changeQuiz(state: Snapshot, slug: string, change: boolean | Record<string, number[]>): Snapshot {
  const quiz = state.quizzes[slug] ?? { fields: {} };
  const fields = { ...quiz.fields };
  const at = Math.max(Date.now(), (quiz.permission?.at ?? 0) + 1, ...Object.values(fields).map(f => f.at + 1));
  const permission = typeof change === "boolean" ? { at, enabled: change } : quiz.permission;
  if (typeof change === "boolean") {
    for (const key of Object.keys(fields)) fields[key] = { ...fields[key], at, shared: change };
  } else {
    for (const [key, picks] of Object.entries(change)) {
      if (fieldKey.test(key) && picks.length <= 32 && picks.every(n => Number.isInteger(n) && n >= 0 && n < 256)) {
        fields[key] = { at, picks, shared: !!permission?.enabled };
      }
    }
  }
  return { ...state, quizzes: { ...state.quizzes, [slug]: { permission, fields } } };
}
