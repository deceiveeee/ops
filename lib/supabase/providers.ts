/**
 * The public settings endpoint reports which providers the project enables.
 * A network failure leaves availability unknown. Only a positive response
 * should send a visitor off-site to Google's authorization flow.
 */
export async function enabledProviders(signal?: AbortSignal): Promise<ReadonlySet<string> | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || signal?.aborted) return null;
  const timeout = new AbortController();
  const abort = () => timeout.abort();
  const timer = setTimeout(abort, 6000);
  signal?.addEventListener("abort", abort, { once: true });
  try {
    const response = await fetch(url.replace(/\/+$/, "") + "/auth/v1/settings", {
      headers: { apikey: key },
      signal: timeout.signal,
      cache: "no-store",
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { external?: Record<string, unknown> };
    if (!body.external || typeof body.external !== "object" || Array.isArray(body.external)) return null;
    return new Set(Object.entries(body.external).filter(([, on]) => on === true).map(([name]) => name));
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}
