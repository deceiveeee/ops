export const CALLBACK_PATH = "/auth/callback";
export const RETURN_COOKIE = "is-auth-return";

// Return only a browser-local path. Check again after URL normalization so a
// path segment such as /segment/.. cannot turn into a network-path reference.
export function returnPath(raw: string | null | undefined): string {
  if (!raw?.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) return "/";
  if (Array.from(raw).some((c) => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127)) return "/";
  const base = "https://return.invalid";
  const url = new URL(raw, base);
  if (url.origin !== base || url.pathname.startsWith("//")) return "/";
  if (/^\/(?:login|signup|forgot-password|auth)(?:\/|$)/.test(url.pathname)) return "/";
  const path = url.pathname + url.search + url.hash;
  return encodeURIComponent(path).length <= 3000 ? path : "/";
}
