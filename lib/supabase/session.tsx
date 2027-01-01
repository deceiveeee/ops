"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { getSupabaseBrowser } from "./client";

type Status = "loading" | "authenticated" | "unauthenticated";

interface SessionValue {
  user: User | null;
  status: Status;
  client: SupabaseClient;
}

const Ctx = createContext<SessionValue | null>(null);

export function SessionProvider({
  children,
  client,
  guestOnly = false,
}: {
  children: ReactNode;
  client?: SupabaseClient;
  guestOnly?: boolean;
}) {
  const supabase = useMemo(() => client ?? getSupabaseBrowser(), [client]);
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<Status>(
    guestOnly ? "unauthenticated" : "loading",
  );

  useEffect(() => {
    if (guestOnly) {
      setUser(null);
      setStatus("unauthenticated");
      return;
    }
    let active = true;
    let changed = false;
    const show = (current: User | null) => {
      if (!active) return;
      setUser(current);
      setStatus(current ? "authenticated" : "unauthenticated");
    };
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active || (changed && event === "INITIAL_SESSION")) return;
      changed = true;
      show(session?.user ?? null);
    });
    // A sign-in or sign-out can arrive while the initial request is in flight.
    void supabase.auth.getUser().then(
      ({ data: { user } }) => { if (!changed) show(user); },
      () => { if (!changed) show(null); },
    );
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [guestOnly, supabase]);

  const value = useMemo<SessionValue>(
    () => ({ user, status, client: supabase }),
    [user, status, supabase],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSession(): SessionValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSession must be used within <SessionProvider>");
  return v;
}
