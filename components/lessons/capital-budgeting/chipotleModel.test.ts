import { describe, expect, it } from "vitest";
import { acquisition, allocate, other, plan, restaurant } from "./chipotleModel";

describe("Chipotle capital plan", () => {
  it("shows the positive total and the loss on the last group separately", () => {
    const base = restaurant(9, 10);
    const extra = restaurant(6, 10);
    expect(base.npv).toBeCloseTo(0.47682447, 7);
    expect(extra.npv).toBeCloseTo(-0.11545035, 7);
    expect(base.npv * 315 + extra.npv * 15).toBeGreaterThan(0);
    expect(restaurant(9, base.irr).npv).toBeCloseTo(0, 8);
    expect(base.payback).toBeCloseTo(1.3 / 0.28917, 8);
  });

  it("keeps the gross budget balanced at all offered allocations", () => {
    expect(other).toBeCloseTo(32);
    for (let n = 0; n <= 330; n += 5) {
      for (let pct = 0; pct <= 100; pct += 5) {
        const a = allocate(n, pct);
        expect(a.newBuild + a.reserve + a.buyback + other + plan.existing).toBeCloseTo(683.7, 8);
      }
    }
  });

  it("discounts the lower first year separately in the Darden illustration", () => {
    const deal = acquisition(17.5, 10);
    expect(deal.npv).toBeCloseTo(-150.713649, 6);
    expect(deal.irr).toBeLessThan(0);
    expect(acquisition(17.5, deal.irr).npv).toBeCloseTo(0, 8);
    expect(acquisition(65, 10).npv).toBeGreaterThan(0);
  });
});
