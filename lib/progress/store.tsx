"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode,
} from "react";
import { count } from "@/lib/counts/count";
import { useSession } from "@/lib/supabase/session";
import type { ModuleCompletion, ProgressDoc } from "./merge";
import { changeQuiz, decode, merge, moduleKey, type Snapshot } from "./snapshot";
import { DraftContext } from "./quiz";
import { syncProgress } from "./sync";

export type { ModuleCompletion, ProgressDoc };
export type SyncStatus = "guest" | "synced" | "saving" | "error" | "offline";
interface ProgressValue {
  ready: boolean;
  syncStatus: SyncStatus;
  getModuleCompletion: (moduleKey: string) => ModuleCompletion;
  isComplete: (moduleKey: string, slug: string) => boolean;
  markComplete: (moduleKey: string, slug: string) => void;
}
const Ctx = createContext<ProgressValue | null>(null);
const guestDrafts = "ops-guest-quizzes-v1";
const accountKey = (id: string) => "ops-account-progress-v1:" + id;
const empty = (): Snapshot => ({ completion: {}, quizzes: {} });

function read(key: string) {
  try { return JSON.parse(localStorage.getItem(key) ?? "null"); }
  catch { return null; }
}
function readDevice(uid: string | null): Snapshot {
  if (uid) return decode(read(accountKey(uid)));
  const raw: Record<string, unknown> = { quiz_v1: read(guestDrafts) };
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (key && moduleKey.test(key)) raw[key] = read(key);
    }
  } catch { /* A browser can deny access to storage. */ }
  return decode(raw);
}
function persist(uid: string | null, snapshot: Snapshot) {
  try {
    if (uid) {
      localStorage.setItem(accountKey(uid), JSON.stringify({ ...snapshot.completion, quiz_v1: snapshot.quizzes }));
    } else {
      for (const [key, flags] of Object.entries(snapshot.completion)) {
        localStorage.setItem(key, JSON.stringify(flags));
      }
      localStorage.setItem(guestDrafts, JSON.stringify(snapshot.quizzes));
    }
    return true;
  } catch { return false; }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { client, user, status } = useSession();
  const uid = user?.id ?? null;
  const [state, setState] = useState<Snapshot>(empty);
  const [ready, setReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("guest");
  const current = useRef(state);
  const owner = useRef<string | null>(null);
  const schedule = useRef<() => void>(() => {});

  const apply = useCallback((next: Snapshot) => {
    current.current = next;
    setState(next);
  }, []);

  useEffect(() => {
    if (status === "loading") return;
    let active = true;
    let running = false;
    let requested = false;
    let retry: ReturnType<typeof setTimeout> | undefined;
    let delay = 3000;
    const previous = owner.current;
    owner.current = uid;
    const guest = readDevice(null);
    const device = uid ? merge(readDevice(uid), guest) : guest;
    // Import a guest session only once. A later sign-in on a shared browser
    // must not absorb the previous learner's progress.
    const initial = previous === uid || previous === null ? merge(device, current.current) : device;
    if (uid && persist(uid, initial)) {
      try {
        for (const key of Object.keys(guest.completion)) localStorage.removeItem(key);
        localStorage.removeItem(guestDrafts);
      } catch { /* Storage may be disabled. */ }
    }
    apply(initial);
    setReady(!uid);
    setSyncStatus(uid ? "saving" : "guest");

    const save = async () => {
      if (!active || !uid) return;
      requested = true;
      if (running) return;
      clearTimeout(retry);
      running = true;
      try {
        while (active && requested) {
          if (!navigator.onLine) { setSyncStatus("offline"); break; }
          requested = false;
          setSyncStatus("saving");
          await syncProgress(client, uid, () => current.current, () => active, merged => {
            if (!active) return;
            apply(merged);
            persist(uid, merged);
          });
          if (!active) return;
          delay = 3000;
          if (!requested) setSyncStatus(navigator.onLine ? "synced" : "offline");
        }
      } catch {
        if (!active) return;
        setSyncStatus(navigator.onLine ? "error" : "offline");
        retry = setTimeout(save, delay);
        delay = Math.min(60000, delay * 2);
      } finally {
        running = false;
        if (active) setReady(true);
      }
    };
    schedule.current = save;
    const refresh = () => {
      const next = merge(current.current, readDevice(uid));
      if (JSON.stringify(next) !== JSON.stringify(current.current)) {
        apply(next);
        void save();
      }
    };
    const wake = () => { refresh(); void save(); };
    const offline = () => { if (uid) setSyncStatus("offline"); };
    const visibility = () => { if (!document.hidden) wake(); };
    window.addEventListener("storage", refresh);
    window.addEventListener("online", wake);
    window.addEventListener("offline", offline);
    window.addEventListener("focus", wake);
    document.addEventListener("visibilitychange", visibility);
    void save();
    return () => {
      active = false;
      clearTimeout(retry);
      schedule.current = () => {};
      window.removeEventListener("storage", refresh);
      window.removeEventListener("online", wake);
      window.removeEventListener("offline", offline);
      window.removeEventListener("focus", wake);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [apply, client, status, uid]);

  const commit = useCallback((next: Snapshot) => {
    apply(next);
    persist(owner.current, next);
    schedule.current();
  }, [apply]);
  const update = useCallback((slug: string, change: boolean | Record<string, number[]>) => {
    const base = merge(current.current, readDevice(owner.current));
    commit(changeQuiz(base, slug, change));
  }, [commit]);
  const markComplete = useCallback((key: string, slug: string) => {
    const base = merge(current.current, readDevice(owner.current));
    const mod = base.completion[key] ?? {};
    if (mod[slug] || !moduleKey.test(key)) return;
    commit({ ...base, completion: { ...base.completion, [key]: { ...mod, [slug]: true } } });
    count({ name: "Lesson finished", lesson: slug });
  }, [commit]);

  const value = useMemo<ProgressValue>(() => ({
    ready, syncStatus, markComplete,
    getModuleCompletion: key => state.completion[key] ?? {},
    isComplete: (key, slug) => Boolean(state.completion[key]?.[slug]),
  }), [ready, syncStatus, state.completion, markComplete]);
  const drafts = useMemo(() => ({ quizzes: state.quizzes, account: uid, update }), [state.quizzes, uid, update]);
  return <Ctx.Provider value={value}><DraftContext.Provider value={drafts}>{children}</DraftContext.Provider></Ctx.Provider>;
}

export function useOptionalProgressStore() {
  return useContext(Ctx);
}
export function useProgressStore(): ProgressValue {
  const value = useOptionalProgressStore();
  if (!value) throw new Error("useProgressStore must be used within <ProgressProvider>");
  return value;
}
