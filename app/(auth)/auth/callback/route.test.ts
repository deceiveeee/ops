import { describe, expect, it, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { RETURN_COOKIE, returnPath } from "@/lib/supabase/return-path";
import { GET } from "./route";

const exchange = vi.hoisted(() => vi.fn());
vi.mock("@/lib/supabase/server", () => ({
  getSupabaseServer: () => ({ auth: { exchangeCodeForSession: exchange } }),
}));

const origin = "https://studio.invalid";
const lesson = "/lessons/equity-valuation-case-lab";
function callback(query: string, next = lesson) {
  const headers = { cookie: RETURN_COOKIE + "=" + encodeURIComponent(next) };
  return GET(new NextRequest(origin + "/auth/callback?" + query, { headers }));
}

describe("sign-in return", () => {
  beforeEach(() => { exchange.mockReset().mockResolvedValue({ error: null }); });

  it("exchanges the code, resumes the current lesson and expires the return cookie", async () => {
    const res = await callback("code=demo");
    expect(exchange).toHaveBeenCalledWith("demo");
    expect(res.headers.get("location")).toBe(lesson);
    expect(res.headers.get("Cache-Control")).toContain("no-store");
    expect(res.cookies.get(RETURN_COOKIE)).toMatchObject({ value: "", path: "/auth/callback" });
  });

  it("honors the explicit email confirmation destination", async () => {
    const res = await callback("code=demo&next=%2Fcourses");
    expect(res.headers.get("location")).toBe("/courses");
  });

  it.each(["error=access_denied", "", "code=demo&error=denied"])("returns to login for %s", async (query) => {
    const res = await callback(query);
    expect(exchange).not.toHaveBeenCalled();
    const location = new URL(res.headers.get("location")!, origin);
    expect(location.origin).toBe(origin);
    expect(location.pathname).toBe("/login");
    expect(location.searchParams.get("next")).toBe(lesson);
    expect(location.searchParams.get("error")).toBe("auth");
    expect(location.searchParams.has("code")).toBe(false);
  });

  it.each(["error", "throw"])("offers a retry when exchange fails via %s", async (outcome) => {
    if (outcome === "error") exchange.mockResolvedValue({ error: { message: "temporary" } });
    else exchange.mockRejectedValue(new Error("offline"));
    const res = await callback("code=demo");
    expect(res.headers.get("location")).toBe("/login?error=auth&next=" + encodeURIComponent(lesson));
  });

  it.each(["https://other.invalid", "//other.invalid", "/\\other.invalid", "/\n/path", "/a/..//remote", "/auth/callback"])
  ("rejects invalid and recursive return paths", async (raw) => {
    expect(returnPath(raw)).toBe("/");
    const res = await callback("code=demo", raw);
    expect(res.headers.get("location")).toBe("/");
  });
});
