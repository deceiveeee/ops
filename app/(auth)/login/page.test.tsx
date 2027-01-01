import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const push = vi.fn();
const signInWithOAuth = vi.fn();
const signInWithPassword = vi.fn();
const providers = vi.fn();
const params = { value: new URLSearchParams("next=/courses") };

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  useSearchParams: () => params.value,
}));

vi.mock("@/lib/supabase/client", () => ({
  getSupabaseBrowser: () => ({ auth: { signInWithOAuth, signInWithPassword } }),
}));

vi.mock("@/lib/supabase/providers", () => ({
  enabledProviders: () => providers(),
}));

import LoginPage from "./page";

const googleButton = () => screen.queryByRole("button", { name: "Continue with Google" });

describe("what the sign-in page offers", () => {
  beforeEach(() => {
    push.mockReset();
    signInWithOAuth.mockReset();
    providers.mockReset();
    params.value = new URLSearchParams("next=/courses");
    vi.stubGlobal("location", { origin: "https://ops.invalid", assign: vi.fn() });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("does not offer a provider the project has turned off", async () => {
    providers.mockResolvedValue(new Set(["email"]));

    render(<LoginPage />);

    // Email is what this project has, so it is what the page asks for.
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(await screen.findByText(/Google sign-in is unavailable/i)).toBeInTheDocument();
    expect(googleButton()).toBeNull();
  });

  it("offers it where the project has it", async () => {
    providers.mockResolvedValue(new Set(["email", "google"]));

    render(<LoginPage />);

    await waitFor(() => expect(googleButton()).toBeInTheDocument());
  });

  it("checks again before leaving the site if the service was unreachable", async () => {
    providers.mockResolvedValue(null);

    render(<LoginPage />);

    await waitFor(() => expect(googleButton()).toBeInTheDocument());
    fireEvent.click(googleButton()!);
    await waitFor(() => expect(providers).toHaveBeenCalledTimes(2));
    await waitFor(() => expect(googleButton()).toBeEnabled());
    expect(screen.getByText(/reach the sign-in service/i)).toBeInTheDocument();
    expect(signInWithOAuth).not.toHaveBeenCalled();
    expect(location.assign).not.toHaveBeenCalled();
  });

  it("stays here when the provider is turned off after the page loads", async () => {
    providers.mockResolvedValueOnce(new Set(["google"])).mockResolvedValueOnce(new Set(["email"]));
    render(<LoginPage />);
    fireEvent.click(await screen.findByRole("button", { name: "Continue with Google" }));
    expect(await screen.findByText(/Google sign-in is unavailable/i)).toBeInTheDocument();
    expect(signInWithOAuth).not.toHaveBeenCalled();
    expect(location.assign).not.toHaveBeenCalled();
  });

  it("uses a safe fallback on password sign-in", async () => {
    params.value = new URLSearchParams("next=//other.invalid");
    providers.mockResolvedValue(new Set(["email"]));
    signInWithPassword.mockResolvedValue({ error: null });
    render(<LoginPage />);
    fireEvent.submit(screen.getByLabelText("Password").closest("form")!);
    await waitFor(() => expect(push).toHaveBeenCalledWith("/"));
  });
});

describe("when the provider refuses", () => {
  beforeEach(() => {
    push.mockReset();
    signInWithOAuth.mockReset();
    providers.mockResolvedValue(new Set(["google"]));
    params.value = new URLSearchParams("next=/courses");
    vi.stubGlobal("location", { origin: "https://ops.invalid", assign: vi.fn() });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("says so on this page instead of sending the learner to the error", async () => {
    signInWithOAuth.mockResolvedValue({
      data: { url: null, provider: "google" },
      error: { message: "Unsupported provider: provider is not enabled" },
    });

    render(<LoginPage />);
    await waitFor(() => expect(googleButton()).toBeInTheDocument());
    fireEvent.click(googleButton()!);

    await waitFor(() => expect(screen.getByText(/not set up on this site yet/i)).toBeInTheDocument());
    // The whole point: the browser stayed here.
    expect((globalThis.location as unknown as { assign: ReturnType<typeof vi.fn> }).assign).not.toHaveBeenCalled();
  });

  it("goes to the provider when it answers with somewhere to go", async () => {
    providers.mockResolvedValueOnce(null).mockResolvedValueOnce(new Set(["google"]));
    signInWithOAuth.mockResolvedValue({
      data: { url: "https://project.supabase.invalid/auth/v1/authorize?provider=google" },
      error: null,
    });

    render(<LoginPage />);
    await waitFor(() => expect(googleButton()).toBeInTheDocument());
    fireEvent.click(googleButton()!);

    await waitFor(() =>
      expect((globalThis.location as unknown as { assign: ReturnType<typeof vi.fn> }).assign).toHaveBeenCalledWith(
        "https://project.supabase.invalid/auth/v1/authorize?provider=google",
      ),
    );
    expect(signInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: { redirectTo: "https://ops.invalid/auth/callback", skipBrowserRedirect: true },
    });
  });

  /**
   * The callback route sends a failed round trip back to `/login?error=auth`.
   * Saying nothing about it leaves someone looking at the form they just came
   * from, unable to tell whether they are signed in.
   */
  it("says what happened when the round trip comes back failed", async () => {
    params.value = new URLSearchParams("error=auth");

    render(<LoginPage />);

    expect(screen.getByText(/did not finish/i)).toBeInTheDocument();
  });
});
