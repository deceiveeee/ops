"use client";

import { useState } from "react";
import reports from "@/lib/studio-project/data/fund-total-returns.json";

// SEC Form N-PORT, ETF classes only. Use exactly this quarter even when
// the rolling return series in Studio is refreshed.
const months = ["July", "August", "September"];
const symbols = ["VTI", "VOO", "VXUS"] as const;
type Fund = typeof symbols[number];

const facts = symbols.map(symbol => {
  const fund = reports.histories.find(item => item.symbol === symbol)!;
  return { symbol, records: months.map((_, index) => {
    const observation = fund.observations.find(item => item.month === "2025-0" + (7 + index))!;
    return {
      value: observation.value,
      source: fund.sources.find(item => item.accession === observation.accession)?.url,
    };
  }) };
});

const dollars = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
const growth = (symbol: Fund, month: number) =>
  1 + facts.find(item => item.symbol === symbol)!.records[month].value;

export default function StrategyChaser() {
  const [choices, setChoices] = useState<Fund[]>([]);
  const [amount, setAmount] = useState("1000");
  const [cost, setCost] = useState("0");
  const principal = Number(amount);
  const charge = Number(cost) / 100;
  const valid = cost.trim() !== "" && Number.isFinite(charge) && charge >= 0 && charge < 1 &&
    Number.isFinite(principal) && principal > 0 && principal <= 1e9;
  const month = choices.length;
  const holdings: Fund[] = ["VTI", ...choices];
  const balance = holdings.reduce((sum, symbol, index) => {
    const switched = index > 0 && holdings[index - 1] !== symbol;
    return sum * (switched ? 1 - charge : 1) * growth(symbol, index);
  }, principal);
  const held = holdings.reduce((sum, _, index) => sum * growth("VTI", index), principal);

  return (
    <div className="space-y-4 py-4">
      <p className="ops-body text-[15px] leading-6">
        Start July 2025 in VTI, which holds US stocks. At each month end, keep it
        or pick the next fund. VOO follows the S&amp;P 500. VXUS holds stocks outside
        the US. Select a return to check its SEC filing.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-[14px]">
          Practice amount in US dollars
          <input type="number" min="0.01" max="1000000000" step="any" value={amount}
            onChange={event => setAmount(event.target.value)}
            className="mt-1 block min-h-11 w-full border border-current bg-transparent px-3" />
        </label>
        <label className="text-[14px]">
          Assumed cost each time you switch (%)
          <input type="number" min="0" max="99.99" step="any" value={cost}
            onChange={event => setCost(event.target.value)}
            className="mt-1 block min-h-11 w-full border border-current bg-transparent px-3" />
        </label>
      </div>
      {!valid && <p role="alert">Enter a positive amount up to $1 billion and a cost from 0% to below 100%.</p>}
      <div aria-live="polite">
        <table className="w-full text-[14px] tabular-nums">
          <caption className="py-2 text-left">2025 monthly total returns in US dollars</caption>
          <thead>
            <tr>
              <th scope="col" className="text-left">Month</th>
              {symbols.map(symbol => <th scope="col" key={symbol} className="text-right">{symbol}</th>)}
            </tr>
          </thead>
          <tbody>
            {holdings.map((holding, index) => (
              <tr key={index} className="border-t border-current">
                <th scope="row" className="py-2 text-left font-normal">{months[index]}</th>
                {facts.map(fund => (
                  <td className="text-right" key={fund.symbol}>
                    <a href={fund.records[index].source} target="_blank" rel="noopener noreferrer"
                      aria-label={months[index] + " " + fund.symbol + " " + (fund.records[index].value * 100).toFixed(2) + "% SEC filing"}
                      className={"underline underline-offset-4 " + (fund.symbol === holding ? "font-semibold" : "")}>
                      {(fund.records[index].value * 100).toFixed(2)}%
                    </a>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {valid && (
          <p className="mt-4 text-[15px] leading-6">
            You held {holdings.join(" → ")}. At the end of {months[month]}, your balance is {dollars(balance)}.
            Holding VTI throughout gives {dollars(held)}.
          </p>
        )}
      </div>
      {month < 2 ? (
        <fieldset>
          <legend className="text-[15px]">What will you hold in {months[month + 1]}?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {symbols.map(symbol => (
              <button key={symbol} type="button" disabled={!valid}
                className="min-h-11 border border-current px-3 text-[14px] hover:underline"
                onClick={() => setChoices(previous => [...previous, symbol])}>
                {holdings[month] === symbol ? "Keep " : "Switch to "}{symbol}
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className="ops-body text-[15px] leading-6">
          VXUS led in August. In September VOO and VXUS finished within 0.01 percentage
          points of each other. Try another switching cost. How much of the difference survives?
        </p>
      )}
      <p className="text-[13px] leading-5">
        SEC Form N-PORT, item B.5. Returns include reinvested distributions.
        The calculation uses unrounded fund returns. The amount and switching cost
        are your assumptions. A switch costs the percentage you entered on the whole
        balance before next month’s return. Taxes are excluded.
      </p>
      {month > 0 && <button type="button" className="min-h-11 underline underline-offset-4"
        onClick={() => setChoices([])}>Replay from July</button>}
    </div>
  );
}
