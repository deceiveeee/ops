import { fireEvent, render, renderHook, screen, act } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import AccountingConsole from "./intro-course-overview/AccountingConsole";
import AppliedDiagnostic from "./intro-course-overview/AppliedDiagnostic";
import AuctionBoxSimulation from "./intro-course-overview/AuctionBoxSimulation";
import MarketLogicConsole from "./intro-course-overview/MarketLogicConsole";
import MiniCheck from "./intro-course-overview/MiniCheck";
import StockFlowVisualizer from "./intro-course-overview/StockFlowVisualizer";
import ValuationManagementDecisionEngine from "./intro-course-overview/ValuationManagementDecisionEngine";
import MasteryCheck from "./present-value-relations/MasteryCheck";
import FundAdvertisementOpening from "./efficient-markets/FundAdvertisementOpening";
import { useResolvedGate } from "./the-capm-and-apt/lesson77/shared";

it.each([
  { Component: AccountingConsole, start: 2, answers: [0, 1, 0, 1, 0, 1], width: 2 },
  { Component: StockFlowVisualizer, start: 0, answers: [0, 1, 0, 1, 0, 1], width: 2 },
  { Component: ValuationManagementDecisionEngine, start: 0, answers: [0, 0, 0, 1, 1, 1, 1], width: 2 },
  { Component: MarketLogicConsole, start: 0, answers: [0, 1, 2, 3, 4, 5], width: 6 },
])("$Component.name requires each classification to be correct", ({ Component, start, answers, width }) => {
  const complete = vi.fn();
  const { container } = render(<Component onComplete={complete} />);
  const choices = Array.from(container.querySelectorAll("button[aria-pressed]")).slice(start);
  const cards = choices.slice(-answers.length * width);
  answers.forEach((correct, i) => {
    cards.slice(i * width, (i + 1) * width).forEach((button, option) => {
      if (option !== correct) fireEvent.click(button);
    });
  });
  expect(complete).not.toHaveBeenCalled();
  answers.forEach((correct, i) => {
    expect(complete).not.toHaveBeenCalled();
    fireEvent.click(cards[i * width + correct]);
  });
  expect(complete).toHaveBeenCalledTimes(1);
});

it("lets a learner fix each diagnostic error before marking the module complete", () => {
  const complete = vi.fn();
  render(<AppliedDiagnostic onComplete={complete} />);
  const buttons = screen.getAllByRole("button");
  const right = [0, 3, 6, 9, 10, 13, 16];
  buttons.forEach((button, i) => {
    if (!right.includes(i)) fireEvent.click(button);
  });
  expect(screen.queryByText(/Module complete/)).toBeNull();
  right.forEach((i) => {
    expect(complete).not.toHaveBeenCalled();
    fireEvent.click(buttons[i]);
  });
  expect(complete).toHaveBeenCalledTimes(1);
  expect(screen.getByText(/Module complete/)).toBeInTheDocument();
});

it("keeps mini-checks open after a wrong choice", () => {
  render(<MiniCheck question="On a specific date?" choices={[
    { id: "s", label: "Stock" }, { id: "f", label: "Flow" },
  ]} correctId="s" feedback="Balance on a date." />);
  fireEvent.click(screen.getByText("Flow"));
  expect(screen.getByText(/Not quite/)).toBeInTheDocument();
  fireEvent.click(screen.getByText("Stock"));
  expect(screen.getByText("Balance on a date.")).toBeInTheDocument();
});

it.each(["$0", "$5", "$20", "$45", "$149"])("allows a second reflection after bidding %s", async (bid) => {
  const complete = vi.fn();
  render(<AuctionBoxSimulation onComplete={complete} />);
  fireEvent.click(screen.getByRole("button", { name: bid }));
  fireEvent.click(await screen.findByRole("button", { name: /Reflect/ }));
  fireEvent.click(await screen.findByText("The box had no value."));
  fireEvent.click(screen.getByText(/professor forced/));
  fireEvent.click(screen.getByText(/Capital markets were not involved/));
  expect(complete).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Students had incomplete information."));
  expect(complete).toHaveBeenCalledTimes(1);
});

it("requires a complete keyword and offers a working retry for a written response", () => {
  const complete = vi.fn();
  render(<MasteryCheck passCount={1} questions={[{
    id: "risk", type: "explain", prompt: "Why?", hint: "Look at risk.",
    keywords: ["same risk"],
  }]} onComplete={complete} />);
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value: "   " } });
  expect(screen.getByText("Check answers").closest("button")).toBeDisabled();
  fireEvent.change(input, { target: { value: "same risksome" } });
  fireEvent.click(screen.getByText("Check answers"));
  expect(complete).not.toHaveBeenCalled();
  expect(screen.queryByText("Re-check")).toBeNull();
  fireEvent.click(screen.getByText("Retry"));
  fireEvent.change(input, { target: { value: "Same-risk alternatives." } });
  fireEvent.click(screen.getByText("Check answers"));
  expect(complete).toHaveBeenCalledTimes(1);
});

it.each(["Yes, clearly", "Probably", "Not enough information"])("keeps the fund reveal consistent after %s", (answer) => {
  render(<FundAdvertisementOpening />);
  fireEvent.click(screen.getByText(answer));
  for (let i = 0; i < 3; i++) fireEvent.click(screen.getByText(/Reveal more/));
  expect(screen.getByText(/its own international benchmark/)).toHaveTextContent(/VXUS beat VTI by 1.90/);
  expect(screen.queryByText(/comparable tech index/)).toBeNull();
});

it("reports a completed practice group once across progress rerenders", () => {
  const complete = vi.fn();
  const { result, rerender } = renderHook(() => useResolvedGate(["a", "b"], () => complete()));
  act(() => result.current("a"));
  expect(complete).not.toHaveBeenCalled();
  act(() => result.current("b"));
  rerender();
  expect(complete).toHaveBeenCalledTimes(1);
});
