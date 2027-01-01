"use client";

import { useState, type ReactNode } from "react";
import { AnswerInput } from "../risk-and-return/AnswerInput";
import { SectionHeading } from "./shared";

const filing = "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm";

// Apple FY2026 Form 10-K, Item 8. The financial statements present the cash
// payments as negatives. Here we use the positive amounts spent, in USD millions.
const apple = {
  dilutedEPS: 8.98, declared: 1.06, netIncome: 132175,
  operatingCash: 145097, capitalSpending: 9041, dividendsPaid: 15721, repurchases: 86390,
};
const afterSpending = apple.operatingCash - apple.capitalSpending;
const ratio = apple.declared / apple.dilutedEPS;
const dollars = (n: number) => "$" + n.toFixed(2);
const pct = (n: number) => (100 * n).toFixed(2) + "%";
const millions = (n: number) => "$" + n.toLocaleString("en-US") + " million";

// Constant share count. Incremental ROE applies to each year's retained
// earnings, starting the following year. All previous earnings persist.
function estimate(early: number, mature: number, r: number, firstROE: number) {
  let earnings = apple.dilutedEPS;
  const years = [1, 2, 3].map(year => {
    const eps = earnings;
    const dividend = eps * early;
    const retained = eps - dividend;
    earnings += retained * firstROE;
    return { year, eps, dividend, retained, pv: dividend / (1 + r) ** year };
  });
  const fourth = earnings * mature;
  const growth = (1 - mature) * 0.1;
  const explicit = years.reduce((sum, row) => sum + row.pv, 0);
  if (r - growth < 1e-10) return null;
  const terminal = fourth / (r - growth);
  const discounted = terminal / (1 + r) ** 3;
  return { years, fourth, growth, explicit, terminal, discounted, value: explicit + discounted };
}

const base = estimate(ratio, 0.6, 0.1, 0.15)!;
const earlyChange = estimate(0.6, 0.6, 0.1, 0.15)!;
const matureChange = estimate(ratio, 0.9, 0.1, 0.15)!;

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-10 space-y-5 border-t border-[var(--ops-divider)] pt-6">
      <SectionHeading index={`4.7.${n}`} eyebrow={`Step ${n} of 7`} title={title} />
      {children}
    </section>
  );
}

const initial = { early: ratio * 100, mature: 60, discount: 10, incremental: 15 };
const settings = [
  ["early", "Dividend payout in years 1 to 3", 0, 100, 0.01],
  ["mature", "Dividend payout from year 4", 10, 100, 5],
  ["incremental", "Return on new investment in years 1 to 3", 0, 25, 1],
  ["discount", "Required return", 6, 16, 0.5],
] as const;

export default function AppleEquityCase() {
  const [inputs, setInputs] = useState(initial);
  const [note, setNote] = useState("");
  const allPaid = estimate(1, inputs.mature / 100, inputs.discount / 100, inputs.incremental / 100);
  const model = estimate(inputs.early / 100, inputs.mature / 100, inputs.discount / 100, inputs.incremental / 100);
  const memo = [
    "Apple · Dividend exercise · " + filing,
    "FY2026 diluted EPS $8.98. Declared per share or RSU $1.06.",
    "Scenario only. Flat year-one EPS, constant shares, no buybacks, 10% return on new investment from year 4.",
    ...settings.map(([key, label]) => label + " · " + pct(inputs[key] / 100)),
    model ? "Present value of dividends per share · " + dollars(model.value) : "No finite Gordon value.",
    "", note.trim(),
  ].join("\n");

  return (
    <div id="lesson-content" className="ops-body text-[16px] leading-7 text-[var(--ops-text-secondary)]">
      <Step n={1} title="Read three statements side by side">
        <p>
          Open <a href={filing} className="underline underline-offset-4" target="_blank" rel="noreferrer">Apple’s annual report</a>.
          In Item 8, find the year ended September 26, 2026. All figures below are in US dollars.
          Start with the income statement, then look at shareholders’ equity and cash flows.
        </p>
        <dl className="divide-y divide-[var(--ops-divider)] tabular-nums">
          {[
            ["Net income", millions(apple.netIncome)],
            ["Diluted earnings per share (EPS)", dollars(apple.dilutedEPS)],
            ["Declared dividend per share or restricted stock unit", dollars(apple.declared)],
            ["Cash from operations", millions(apple.operatingCash)],
            ["Spending on property, plant and equipment", millions(apple.capitalSpending)],
            ["Cash paid for dividends and equivalents", millions(apple.dividendsPaid)],
            ["Cash spent repurchasing shares", millions(apple.repurchases)],
          ].map(([label, value]) => (
            <div className="flex flex-wrap justify-between gap-x-4 py-2" key={label}>
              <dt>{label}</dt><dd className="font-medium text-[var(--ops-text-primary)]">{value}</dd>
            </div>
          ))}
        </dl>
        <p>
          A dividend sends cash to shareholders. A buyback sends cash to holders selling their shares.
          Apple spent {(apple.repurchases / apple.dividendsPaid).toFixed(1)} times as much on buybacks as it paid in dividends and equivalents.
          Compare this spending to the model below, which reinvests all earnings left after dividends.
        </p>
        <AnswerInput label="Subtract spending on property, plant and equipment from operating cash. Enter the result in millions, without commas."
          unit="" answer={afterSpending} decimals={0} tolerance={0.001}
          hints={["Use the two cash flow figures.", "Subtract 9,041 from 145,097."]}
          solution={millions(afterSpending) + " remained before other uses of cash. This calculation alone cannot tell us how much Apple can distribute."} />
      </Step>

      <Step n={2} title="Build a three-year forecast">
        <p>
          The dividend payout ratio measures how much of earnings goes to dividends. Dividing $1.06 by $8.98
          gives a rough per-share ratio of {pct(ratio)}. This estimate combines a declared dividend and diluted EPS.
          It excludes buybacks.
        </p>
        <p>
          From here on, every future figure is a modeling assumption or a calculation.
          Hold first-year EPS at $8.98 and use the same dividend ratio for three years.
          Keep the share count fixed and suspend buybacks so every remaining dollar is reinvested.
          Assume those investments earn 15% each year starting the next year. This is the return on newly
          reinvested equity, or incremental ROE. Existing earnings continue.
        </p>
        <p>Year 1 leaves $8.98 − $1.06 = $7.92 to reinvest. At 15%, this adds about $1.19 to next year’s EPS.</p>
        <AnswerInput label="Add the new earnings to the starting EPS. What is year 2 EPS in dollars?"
          answer={base.years[1].eps} prefix="$" unit="" tolerance={0.01}
          hints={["Start with $8.98.", "Add 15% of $7.92."]} solution="8.98 + 7.92 × 0.15 = 10.168, or $10.17." />
        <details className="space-y-3">
          <summary className="cursor-pointer py-2 underline underline-offset-4">Check the full forecast</summary>
          <table className="w-full text-right text-[13px] tabular-nums sm:text-[15px]">
            <caption className="text-left">Model amounts per share · rounded for display</caption>
            <thead><tr><th scope="col" className="text-left">Year</th><th scope="col">EPS</th><th scope="col">Dividend</th><th scope="col">Reinvested</th></tr></thead>
            <tbody>{base.years.map(row => (
              <tr key={row.year} className="border-t border-[var(--ops-divider)]">
                <th scope="row" className="py-2 text-left font-normal">{row.year}</th>
                <td>{dollars(row.eps)}</td><td>{dollars(row.dividend)}</td><td>{dollars(row.retained)}</td>
              </tr>
            ))}</tbody>
          </table>
        </details>
      </Step>

      <Step n={3} title="Put a value on later dividends">
        <p>
          From year 4, assume a 60% payout and 10% incremental ROE. Growth after year 4 is then 40% × 10% = 4%.
          The final year of 15% reinvestment still feeds into year 4 earnings. Applying the new payout gives a
          year 4 dividend of {dollars(base.fourth)}.
        </p>
        <p>
          The return shareholders require is the cost of equity, r. Set it to 10%.
          Terminal value at the end of year 3 combines all subsequent dividends into one amount.
          Divide the year 4 dividend by the gap between r and long-run growth, g. This requires r above g.
        </p>
        <AnswerInput label="Estimate terminal value at the end of year 3 in dollars per share."
          answer={base.terminal} unit="" prefix="$" tolerance={0.1}
          hints={["Subtract 4% from 10%.", "Divide the year 4 dividend by 0.06."]}
          solution={dollars(base.fourth) + " ÷ 0.06 gives about " + dollars(base.terminal) + " using the unrounded dividend."} />
        <p>
          Bring each payment back to today by dividing by 1.10 raised to its year number.
          The first three dividends contribute {dollars(base.explicit)} today.
          Terminal value contributes {dollars(base.discounted)}, or {pct(base.discounted / base.value)} of the total.
          Together they give <strong>{dollars(base.value)} per share under these assumptions.</strong>
        </p>
      </Step>

      <Step n={4} title="When does a bigger dividend help?">
        <p>
          Raise the first three payouts to 60% of earnings. Value falls from {dollars(base.value)} to {dollars(earlyChange.value)}.
          The model gives up reinvestment earning 15% when shareholders require 10%. That difference creates value.
        </p>
        <p>
          Reset the early payout and raise the later payout to 90%. Value stays at {dollars(matureChange.value)}.
          Once new investments earn exactly the required return, keeping a dollar and paying it out have the same
          present value. Later dividends grow more slowly after the larger first payment.
        </p>
      </Step>

      <Step n={5} title="Stress-test the assumptions">
        <p>
          Change one control at a time. Start by raising the required return.
          A higher discount rate reduces today’s value of the same future payments.
          The last stage keeps a 10% return on new investment throughout.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {settings.map(([key, label, min, max, step]) => (
            <label className="block" key={key}>
              {label} · <strong>{pct(inputs[key] / 100)}</strong>
              <input type="range" min={min} max={max} step={step} value={inputs[key]}
                aria-label={label} aria-valuetext={pct(inputs[key] / 100)}
                onChange={e => setInputs({ ...inputs, [key]: Number(e.target.value) })}
                className="block h-11 w-full accent-[var(--brass)]" />
            </label>
          ))}
        </div>
        <div aria-live="polite" className="border-y border-[var(--ops-divider)] py-4 tabular-nums">
          {model ? (
            <>
              <p className="text-2xl text-[var(--ops-text-primary)]">{dollars(model.value)} per share in your model</p>
              <p>Growth {pct(model.growth)} · First three dividends today {dollars(model.explicit)} · Later dividends today {dollars(model.discounted)}</p>
              {allPaid && <p>Paying out every dollar in years 1–3 would give {dollars(allPaid.value)} per share with the same later assumptions. Your payout choice changes that value by {dollars(model.value - allPaid.value)}.</p>}
            </>
          ) : <p>Long-run growth has reached or exceeded the required return. The Gordon formula has no finite value here. Raise the required return or the later payout.</p>}
        </div>
        <button type="button" onClick={() => setInputs(initial)} className="min-h-11 underline underline-offset-4">Restore starting assumptions</button>
      </Step>

      <Step n={6} title="Challenge the result">
        <p>
          Price divided by earnings gives a P/E multiple. Using our starting model value and year 1 earnings gives
          {" "}{(base.value / apple.dilutedEPS).toFixed(2)} times earnings. Apple’s traded multiple would require a dated market price.
        </p>
        <p>
          If $8.98 could be paid out every year forever with no growth, those earnings would be worth $89.80 at 10%.
          The remaining {dollars(base.value - apple.dilutedEPS / 0.1)} of our starting model is the present value of growth opportunities (PVGO).
          If current earnings depend on temporary conditions, that $89.80 baseline needs rebuilding.
        </p>
        <p>
          Try 10% required return and 10% mature payout. That leaves 90% to reinvest at 10%, giving 9% long-run growth.
          With only one percentage point between r and g, a small change in either can move the result sharply.
          Using one strong year of EPS growth forever can even break the calculation.
        </p>
      </Step>

      <Step n={7} title="Keep a record of your estimate">
        <p>
          Write down which assumption moved the result most. Compare the model’s payout with Apple’s actual
          use of cash, then name a figure you would verify in the next annual report before trusting the estimate.
        </p>
        <label className="block">
          Your valuation memo
          <textarea className="mt-2 block w-full border border-[var(--ops-control-border)] bg-transparent p-3" rows={4}
            value={note} onChange={event => setNote(event.target.value)} />
        </label>
        <p className="text-[14px]">The note clears when you leave. The download includes your current assumptions, result and filing link.</p>
        {note.trim() && <a download="apple-dividend-model.txt" href={"data:text/plain;charset=utf-8," + encodeURIComponent(memo)} className="inline-block py-2 underline underline-offset-4">Download my memo</a>}
      </Step>
    </div>
  );
}
