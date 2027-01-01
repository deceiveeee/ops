"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { authErrorMessage } from "@/lib/supabase/auth-errors";
import { enabledProviders } from "@/lib/supabase/providers";
import { CALLBACK_PATH, RETURN_COOKIE } from "@/lib/supabase/return-path";

type Availability = "checking" | "on" | "off" | "unknown";

function availability(providers: ReadonlySet<string> | null): Availability {
  return providers === null ? "unknown" : providers.has("google") ? "on" : "off";
}

export default function GoogleSignIn({
  next, busy, setBusy, setError,
}: {
  next: string;
  busy: boolean;
  setBusy: (busy: boolean) => void;
  setError: (message: string | null) => void;
}) {
  const [google, setGoogle] = useState<Availability>("checking");
  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    const check = new AbortController();
    pending.current = check;
    void enabledProviders(check.signal).then((providers) => {
      if (!check.signal.aborted) setGoogle(availability(providers));
    });
    return () => pending.current?.abort();
  }, []);

  async function start() {
    if (busy) return;
    const check = new AbortController();
    pending.current = check;
    setBusy(true);
    setError(null);
    try {
      // signInWithOAuth builds a URL locally, even for a disabled provider.
      // Recheck here so stale settings or a failed lookup keep us on this page.
      const status = availability(await enabledProviders(check.signal));
      if (check.signal.aborted) return;
      setGoogle(status);
      if (status !== "on") return;

      const { data, error } = await getSupabaseBrowser().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: location.origin + CALLBACK_PATH, skipBrowserRedirect: true },
      });
      if (check.signal.aborted) return;
      if (error || !data?.url) {
        setError(authErrorMessage(error) ?? "Google sign-in could not start. Try again in a moment.");
        return;
      }
      // Keep the OAuth redirect identical to the allowed URL for every lesson.
      const secure = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = RETURN_COOKIE + "=" + encodeURIComponent(next) +
        "; Path=" + CALLBACK_PATH + "; Max-Age=600; SameSite=Lax" + secure;
      window.location.assign(data.url);
    } catch {
      if (!check.signal.aborted) setError("Google sign-in could not start. Allow cookies and try again.");
    } finally {
      if (!check.signal.aborted) setBusy(false);
    }
  }

  if (google === "checking") return null;
  return (
    <>
      <div className="my-5 h-px bg-white/10" />
      {google !== "off" && (
        <Button variant="outline" size="md" onClick={() => void start()} disabled={busy} className="w-full">
          Continue with Google
        </Button>
      )}
      {google === "off" && (
        <p role="status" className="text-[14px] text-slate-400">
          Google sign-in is unavailable here. Use your email and password.
        </p>
      )}
      {google === "unknown" && (
        <p role="status" className="mt-3 text-[14px] text-slate-400">
          We couldn’t reach the sign-in service. You can keep learning in this browser and try Google again later.
        </p>
      )}
    </>
  );
}
