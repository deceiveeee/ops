import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ShockLabScene } from "./DiversificationRiskJourney";

const HOLDINGS = ["Apple", "American Express", "Bank of America", "Coca-Cola"];

/** "−9%", "+1%", "−4.3%" → -9, 1, -4.3. The lesson prints a true minus sign. */
function readMove(text: string | null | undefined): number {
  const cleaned = (text ?? "").replace("−", "-").replace("%", "").trim();
  const value = Number(cleaned);
  if (!Number.isFinite(value)) throw new Error(`Not a percentage: "${text}"`);
  return value;
}

function valueBelow(label: string): number {
  return readMove(screen.getByText(label).nextElementSibling?.textContent);
}

function shockResult(button: string) {
  fireEvent.click(screen.getByRole("button", { name: button }));
  return {
    holdings: HOLDINGS.map(valueBelow),
    apple: valueBelow("Apple move"),
    portfolio: valueBelow("Portfolio move"),
  };
}

const mean = (xs: number[]) => xs.reduce((sum, x) => sum + x, 0) / xs.length;

describe("Lesson 3.2 shock scene", () => {
  // The scene states the portfolio is equal-weight, so the portfolio move a
  // learner reads must be the plain average of the four holding moves they see.
  it.each(["Q1 2024 · Apple falls alone", "Q1 2020 · All four fall"])(
    "shows a portfolio move equal to the average of the holdings it shows (%s)",
    (button) => {
      render(<ShockLabScene onComplete={vi.fn()} />);
      const result = shockResult(button);
      // Both the holdings and the portfolio were rounded independently.
      expect(Math.abs(result.portfolio - mean(result.holdings))).toBeLessThan(0.1);
      expect(result.apple).toBe(result.holdings[0]);
    },
  );

  it("replays the filings, including a quarter when the basket lagged Apple", () => {
    render(<ShockLabScene onComplete={vi.fn()} />);
    // Price changes exclude dividends. The average uses unrounded returns.
    expect(shockResult("Q1 2024 · Apple falls alone")).toEqual({
      holdings: [-10.9, 21.5, 12.6, 3.8],
      apple: -10.9,
      portfolio: 6.8,
    });
    // First quarter of 2020.
    expect(shockResult("Q1 2020 · All four fall")).toEqual({
      holdings: [-13.4, -31.2, -39.7, -20.1],
      apple: -13.4,
      portfolio: -26.1,
    });
  });

  it("completes once both shocks have been tried", () => {
    const onComplete = vi.fn();
    render(<ShockLabScene onComplete={onComplete} />);
    fireEvent.click(screen.getByRole("button", { name: "Q1 2024 · Apple falls alone" }));
    expect(onComplete).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Q1 2020 · All four fall" }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
