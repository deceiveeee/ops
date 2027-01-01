import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { changeQuiz, decode, forCloud, merge } from "./snapshot";
import { syncProgress } from "./sync";

const quiz = "fixed-income-bond-markets-cash-flows-discount-bonds";
const key = "mastery-v1:q0";
const flags = "ops-m3-completion-v1";

describe("quiz sync", () => {
  it("keeps answers private by default and shares only the opted-in lesson", () => {
    const local = changeQuiz(decode({}), quiz, { [key]: [1, 2] });
    const both = changeQuiz(local, "another-lesson", { [key]: [0] });
    expect(forCloud(both)).toEqual({});
    const cloud = decode(forCloud(changeQuiz(both, quiz, true)));
    expect(cloud.quizzes[quiz].fields[key].picks).toEqual([1, 2]);
    expect(cloud.quizzes["another-lesson"]).toBeUndefined();
    expect(cloud.completion).toEqual({});
  });

  it("merges distinct questions without unioning replacements for a multi-select", () => {
    const a = changeQuiz(changeQuiz(decode({}), quiz, true), quiz, { [key]: [0, 2] });
    const b = changeQuiz(a, quiz, { [key]: [1], "mastery-v1:q1": [0] });
    const combined = merge(b, a);
    expect(combined.quizzes[quiz].fields[key].picks).toEqual([1]);
    const retry = changeQuiz(combined, quiz, { [key]: [] });
    expect(merge(a, retry).quizzes[quiz].fields[key].picks).toEqual([]);
    expect(merge(retry, a).quizzes[quiz].fields[key].picks).toEqual([]);
  });

  it("an opt-out survives a stale browser reconnecting", () => {
    const a = changeQuiz(changeQuiz(decode({}), quiz, true), quiz, { [key]: [2] });
    const off = decode(forCloud(changeQuiz(a, quiz, false)));
    const later = decode(forCloud(merge(a, off)));
    expect(later.quizzes[quiz].fields).toEqual({});
    expect(later.quizzes[quiz].permission?.enabled).toBe(false);
  });

  it("discards non-quiz data and invalid pick values read from storage", () => {
    const doc = decode({
      "ops-notes-completion-v1": { secret: true },
      [flags]: { ok: true, forged: "yes" },
      quiz_v1: { [quiz]: { permission: { enabled: true, at: 1 },
        fields: { [key]: { at: 123, picks: ["private"], shared: true },
          "other:q1": { at: 456, picks: [-1], shared: true } } } },
    });
    expect(doc.completion).toEqual({ [flags]: { ok: true } });
    expect(doc.quizzes[quiz].fields).toEqual({});
  });

  it("re-reads the union when another device finishes during a write", async () => {
    let current = decode({ [flags]: { first: true } });
    const read = vi.fn()
      .mockResolvedValueOnce({ data: { completion: {}, updated_at: "2026-11-01T01:00:00Z" } })
      .mockResolvedValueOnce({ data: { completion: { [flags]: { second: true } }, updated_at: "2026-11-01T01:00:01Z" } });
    const write = vi.fn().mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: { updated_at: "new" } });
    const chain = { eq: () => chain, select: () => chain, maybeSingle: write };
    const update = vi.fn(() => chain);
    const client = { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: read }) }), update }) };
    await syncProgress(client as unknown as SupabaseClient, "a", () => current, () => true, s => { current = s; });
    expect(read).toHaveBeenCalledTimes(2);
    expect(update).toHaveBeenLastCalledWith(expect.objectContaining({
      user_id: "a", completion: { [flags]: { first: true, second: true } },
    }));
  });

  it("discards a late read after the session changes", async () => {
    let active = true;
    const accept = vi.fn();
    const client = { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => {
      active = false;
      return { data: { completion: { [flags]: { other: true } } } };
    } }) }) }) };
    await syncProgress(client as unknown as SupabaseClient, "a", () => decode({}), () => active, accept);
    expect(accept).not.toHaveBeenCalled();
  });
});
