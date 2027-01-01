import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import ValueAtRisk from "./ValueAtRisk";

it("moves the cutoff while keeping all six one-day losses fixed", () => {
  render(<ValueAtRisk />);
  const tail = within(screen.getByRole("list"));
  const levels = within(screen.getByRole("group", { name: "Confidence level" }));
  const low = levels.getByRole("button", { name: "95%" });
  const high = levels.getByRole("button", { name: "99%" });
  expect(low).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText(/One-day VaR at 95% is \$219/).parentElement).toHaveTextContent("5 of 100");
  expect(tail.getAllByRole("listitem")[0]).toHaveTextContent("VaR");
  fireEvent.click(high);
  expect(high).toHaveAttribute("aria-pressed", "true");
  expect(low).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByText(/One-day VaR at 99% is \$512/).parentElement).toHaveTextContent("1 of 100");
  expect(tail.getAllByRole("listitem")[4]).toHaveTextContent("VaR");
  expect(tail.getAllByText(/^\$\d+$/).map((node) => node.textContent))
    .toEqual(["$219", "$238", "$288", "$353", "$512", "$591"]);
  fireEvent.click(low);
  expect(tail.getAllByRole("listitem")[0]).toHaveTextContent("VaR");
});

it("gives feedback on both misconceptions and accepts a retry on the filing", () => {
  render(<ValueAtRisk />);
  const feedback = screen.getByRole("status");
  expect(feedback).toBeEmptyDOMElement();
  fireEvent.click(screen.getByRole("button", { name: /most it could lose/ }));
  expect(feedback).toHaveTextContent("Larger losses were possible");
  fireEvent.click(screen.getByRole("button", { name: /losing exactly/ }));
  expect(feedback).toHaveTextContent("gains and smaller losses");
  fireEvent.click(screen.getByRole("button", { name: /5% chance of losing more/ }));
  expect(feedback).toHaveTextContent("Correct");
});
