import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseServer } from "@/lib/supabase/server";
import { CALLBACK_PATH, RETURN_COOKIE, returnPath } from "@/lib/supabase/return-path";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  // Existing email confirmations and links issued before this change use next.
  const next = returnPath(url.searchParams.get("next") ?? request.cookies.get(RETURN_COOKIE)?.value);
  const target = new URL("/login", url.origin);
  target.searchParams.set("error", "auth");
  if (next !== "/") target.searchParams.set("next", next);

  let destination = target;
  if (code && !url.searchParams.has("error")) {
    try {
      const supabase = getSupabaseServer();
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) destination = new URL(next, url.origin);
    } catch {
      // Keep the return path for a retry without echoing OAuth credentials.
    }
  }

  // Preserve the host that received the PKCE cookie, even behind a proxy
  // where request.url may represent a different internal origin.
  const response = new NextResponse(null, {
    status: 303,
    headers: {
      Location: destination.pathname + destination.search + destination.hash,
      "Cache-Control": "private, no-store",
    },
  });
  response.cookies.set(RETURN_COOKIE, "", { path: CALLBACK_PATH, maxAge: 0 });
  return response;
}
