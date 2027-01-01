"use client";

import { useState, type ReactNode } from "react";
import returns from "@/lib/studio-project/data/fund-total-returns.json";
import { useReportRRComplete } from "@/lib/rr-progress";
import { AnswerInput } from "./AnswerInput";
import RRLayout from "./RRLayout";
import RRSourcePanel from "./RRSourcePanel";
import PVHero from "@/components/lessons/present-value-relations/PVHero";
import { LessonSummary, MasteryCheck, SectionHeading, type MasteryQuestion } from "./shared";

// The observation month and share class matter. VXUS files on a different
// quarter-end schedule. Keep the March 2026 replay out of all 2025 estimates.
const funds = ["VTI", "VOO", "VXUS"].map(symbol => {
  const fund = returns.histories.find(h => h.symbol === symbol);
  if (!fund) throw new Error("Missing fund history for " + symbol);
  return fund;
});
const dates = Array.from({ length: 12 }, (_, i) => "2025-" + String(i + 1).padStart(2, "0"));
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const replay = "2026-03";
const rows = [...dates, replay].map(month => funds.map(fund => {
  const observation = fund.observations.find(o => o.month === month);
  const report = fund.sources.find(s => s.accession === observation?.accession);
  if (!observation || !report) throw new Error("Missing filing for " + fund.symbol + " " + month);
  return { pct: observation.value * 100, report };
}));

type Series = number[];
const [vti, voo, vxus] = funds.map((_, i) => rows.slice(0, dates.length).map(row => row[i].pct));
const sum = (a: Series) => a.reduce((x, y) => x + y, 0);
const mean = (a: Series) => sum(a) / a.length;
const growth = (a: Series) => a.reduce((value, r) => value * (1 + r / 100), 1);
const compound = (a: Series) => 100 * (growth(a) ** (1 / a.length) - 1);
function covariance(a: Series, b: Series) {
  const x = mean(a), y = mean(b);
  return sum(a.map((r, i) => (r - x) * (b[i] - y))) / (a.length - 1);
}
const volatility = (a: Series) => Math.sqrt(covariance(a, a));
const correlation = (a: Series, b: Series) => covariance(a, b) / (volatility(a) * volatility(b));
const beta = (a: Series) => covariance(a, vti) / covariance(vti, vti);
const pct = (n: number) => n.toFixed(2) + "%";
const mix = (row: typeof rows[number], weight: number) =>
  (1 - weight) * (row[0].pct + row[1].pct) / 2 + weight * row[2].pct;
const sample = (weight: number) => rows.slice(0, dates.length).map(row => mix(row, weight));
const a = sample(0);
const b = sample(0.3);
const march25 = rows[2];
const march26 = rows[dates.length];
const link = "underline underline-offset-4 hover:text-[var(--brass)] focus-visible:outline-2";
const body = "ops-body text-[16px] leading-7 text-[var(--ops-text-secondary)]";
const prompt = "font-medium text-[var(--ops-text-primary)]";

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-10 space-y-5 border-t border-[var(--ops-divider)] pt-6">
      <SectionHeading index={`5.6.${n}`} eyebrow={`Step ${n} of 8`} title={title} />
      {children}
    </section>
  );
}

function Ledger() {
  return (
    <div>
      <table className="w-full text-right text-[13px] tabular-nums sm:text-[15px]">
        <caption className="py-2 text-left">Monthly total returns in US dollars, 2025</caption>
        <thead>
          <tr>
            <th scope="col" className="py-2 text-left font-medium">Month</th>
            {funds.map(f => <th scope="col" className="font-medium" key={f.symbol}>{f.symbol}</th>)}
          </tr>
        </thead>
        <tbody>
          {dates.map((month, i) => (
            <tr key={month} className={i === 2 ? "bg-[var(--ops-accent-soft)]" : "border-t border-[var(--ops-divider)]"}>
              <th scope="row" className="py-1.5 text-left font-normal">{months[i]}</th>
              {rows[i].map(({ pct: value, report }, j) => (
                <td key={funds[j].symbol}>
                  <a className={link} href={report.url} target="_blank" rel="noreferrer"
                    aria-label={funds[j].symbol + " " + month + ", " + pct(value) + ", open SEC filing"}>
                    {pct(value)}
                  </a>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <details className="mt-3 text-[14px] leading-6">
        <summary className="cursor-pointer py-2">How to verify a return in the original filing</summary>
        <p>
          Each number links to the report filed with the US Securities and Exchange Commission (SEC).
          Search the document for the fund’s class ID. The monthly returns appear in time order under
          monthlyTotReturn. For March 2025, use the third value for VTI and VOO, the second for VXUS.
          The table rounds to two decimals. The calculations use the full published figures.
        </p>
        <ul className="my-3">
          {funds.map(f => <li key={f.symbol}>{f.symbol} · {f.name} · {f.classId}</li>)}
        </ul>
        <a href="https://www.sec.gov/files/formn-port.pdf#page=9" className={link} target="_blank" rel="noreferrer">Form N-PORT, item B.5</a>
      </details>
    </div>
  );
}

function Compare() {
  const [weight, setWeight] = useState(30);
  const trial = sample(weight / 100);
  const measures: [string, (values: Series) => string][] = [
    ["Monthly mean", x => pct(mean(x))],
    ["Monthly volatility", x => pct(volatility(x))],
    ["Beta vs VTI", x => beta(x).toFixed(2)],
    ["Year return", x => pct(100 * (growth(x) - 1))],
    ["March 2025", x => pct(x[2])],
  ];
  return (
    <div className="space-y-4">
      <p>
        Start with equal parts VTI and VOO. Move some of each into VXUS, keeping the US funds equal.
        We reset those weights at the start of each month and leave out taxes and trading costs.
        The mixes are your calculations using published returns. They have no trading history of their own.
      </p>
      <label className="block">
        <span className={prompt}>Share in VXUS · {weight}%</span>
        <input type="range" min={0} max={100} step={5} value={weight}
          aria-label="Share in VXUS" aria-valuetext={weight + " percent"}
          onChange={event => setWeight(Number(event.target.value))}
          className="block h-11 w-full accent-[var(--brass)]" />
      </label>
      <p className="tabular-nums">VTI {(100 - weight) / 2}% · VOO {(100 - weight) / 2}% · VXUS {weight}%</p>
      <table className="w-full text-right text-[13px] leading-5 tabular-nums sm:text-[15px]">
        <caption className="pb-3 text-left">2025 results · A holds 0% VXUS and B holds 30%</caption>
        <thead><tr>
          {["Measure", "A", "B", "Yours"].map((name, i) =>
            <th key={name} className={i ? "font-medium" : "text-left font-medium"} scope="col">{name}</th>)}
        </tr></thead>
        <tbody>
          {measures.map(([label, measure]) => (
            <tr key={label} className="border-t border-[var(--ops-divider)]">
              <th className="py-3 text-left font-normal" scope="row">{label}</th>
              <td>{measure(a)}</td><td>{measure(b)}</td><td className="text-[var(--brass)]">{measure(trial)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p aria-live="polite">
        At {weight}% VXUS, monthly volatility was {pct(volatility(trial))}.
        Your mix {volatility(trial) < volatility(a) && beta(trial) < beta(a) ? "reduced both measures" : "matched both measures"} compared with A in 2025.
      </p>
    </div>
  );
}

const questions: MasteryQuestion[] = [
  {
    id: "m1", type: "single", prompt: "Which measure captures the rate that compounds to the 2025 result?",
    choices: [{ id: "a", label: "Arithmetic monthly mean" }, { id: "b", label: "Geometric monthly mean" }, { id: "c", label: "Beta" }],
    correctId: "b", hint: "The geometric mean multiplies monthly growth factors and takes the twelfth root.",
  },
  {
    id: "m2", type: "single", prompt: "Which fund moved almost in lockstep with VTI during 2025?",
    choices: [{ id: "a", label: "VXUS" }, { id: "b", label: "Both equally" }, { id: "c", label: "VOO" }],
    correctId: "c", hint: "VOO’s correlation with VTI was close to one.",
  },
  {
    id: "m3", type: "single", prompt: "How sensitive was portfolio B to VTI in 2025?",
    choices: [{ id: "a", label: "Beta near 0.78" }, { id: "b", label: "Beta near 0.31" }, { id: "c", label: "Beta near 0.98" }],
    correctId: "a", hint: "Use 35% of VTI’s beta, 35% of VOO’s and 30% of VXUS’s.",
  },
  {
    id: "m4", type: "single", prompt: "Which mix had both lower monthly volatility and lower beta in 2025?",
    choices: [{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "They were identical" }],
    correctId: "b", hint: "B had 2.60% monthly volatility and 0.78 beta. A had 3.23% and 0.98.",
  },
  {
    id: "m5", type: "single", prompt: "How much did VXUS contribute to B’s March 2026 return?",
    choices: [{ id: "a", label: "−2.59 percentage points" }, { id: "b", label: "−8.62 percentage points" }, { id: "c", label: "+0.08 percentage points" }],
    correctId: "a", hint: "B held 30% in VXUS. Multiply its return of −8.62% by 0.30.",
  },
  {
    id: "m6", type: "single", prompt: "What can you defend after both March declines?",
    choices: [{ id: "a", label: "A will always lose less." }, { id: "b", label: "A lower beta sets a floor on losses." }, { id: "c", label: "B lost less in March 2025 and more in March 2026." }],
    correctId: "c", hint: "The two dates show how the same weights can produce different rankings.",
  },
];

export default function Lesson5_6() {
  const report = useReportRRComplete("risk-portfolio-risk-lab");
  const [note, setNote] = useState("");
  const [pick, setPick] = useState("");
  const firstQuarter = vti.slice(0, 3);
  const cov = covariance(vti, vxus);
  const correlationUS = correlation(vti, voo).toFixed(3);
  const correlationIntl = correlation(vti, vxus).toFixed(3);
  const marchContribution = march26[2].pct * 0.3;
  const copy = "Portfolio Risk Lab · 2025 returns and March 2026 replay\n" +
    "Weights (VTI / VOO / VXUS) · A 50/50/0 · B 35/35/30 · Monthly reset\n" +
    `2025 volatility · A ${pct(volatility(a))} · B ${pct(volatility(b))}\n` +
    `2025 beta vs VTI · A ${beta(a).toFixed(2)} · B ${beta(b).toFixed(2)}\n` +
    `March 2025 · A ${pct(a[2])} · B ${pct(b[2])}\n` +
    `March 2026 · A ${pct(mix(march26, 0))} · B ${pct(mix(march26, 0.3))}\n\n` +
    note.trim() + "\n\nSEC Form N-PORT, item B.5\n" +
    funds.map((f, i) => f.symbol + " · " + f.classId + "\n" +
      [...new Set(rows.map(row => row[i].report.url))].join("\n")).join("\n");
  return (
    <RRLayout>
      <PVHero index="5.6" eyebrow="Lesson 5.6 · Risk and return" heading="Portfolio Risk Lab"
        subheading="In March 2025, two big US stock funds each fell more than 5%. Would owning a third fund have helped? Check the returns, then try the same mix a year later."
        primaryLabel="Compare the returns" />
      <div className={body} id="lesson-content">
        <Step n={1} title="What did the funds actually earn?">
          <p>
            A ticker is the short code used to trade a fund. Here, VTI tracks the broad US stock market,
            VOO tracks the S&amp;P 500, and VXUS holds shares outside the US. Each holds a basket of companies.
            We’ll use VTI as the US benchmark, the yardstick for comparing movements.
          </p>
          <p>
            Each return measures the change in the value of a fund’s holdings per share, called net asset
            value, with distributions reinvested. A negative number means a loss. Follow any number back to its filing.
          </p>
          <Ledger />
        </Step>
        <Step n={2} title="What would show up on a statement?">
          <p>
            The arithmetic mean is the sum divided by the number of months. For VTI in January through March,
            (3.10 − 1.91 − 5.88) ÷ 3 gives about {pct(mean(firstQuarter))} per month.
            Your balance compounds because each month begins where the last one ended.
            Starting with $100 as a measuring unit gives $100 × 1.03096 × 0.98092 × 0.94116 ≈ ${(100 * growth(firstQuarter)).toFixed(2)}.
          </p>
          <p>
            The geometric mean is the steady monthly rate that gets you to the same ending value.
            Divide that ending balance by 100, take the cube root and subtract 1. Here that gives {pct(compound(firstQuarter))}.
          </p>
          <AnswerInput label="Use the first three rows. What was VOO’s arithmetic mean per month?" answer={mean(voo.slice(0, 3))}
            tolerance={0.01} hints={["Keep the minus signs for February and March.", "Divide the sum by three."]}
            solution="(2.78 − 1.31 − 5.64) ÷ 3 ≈ −1.39%." />
        </Step>
        <Step n={3} title="Measure the swings">
          <p>
            Monthly volatility measures how far individual months spread around the average.
            For each VTI month, subtract its 2025 mean of {pct(mean(vti))}, then square the difference.
            January contributes about {((vti[0] - mean(vti)) ** 2).toFixed(2)} squared percentage points.
            Sum all twelve squares and divide by 11 to estimate sample variance.
          </p>
          <AnswerInput label={`VTI’s sample variance was ${covariance(vti, vti).toFixed(2)} in squared percentage points. Take the square root. What was monthly volatility?`}
            answer={volatility(vti)} tolerance={0.01} hints={["The result is between 3% and 4%.", "Use the square root of 10.80."]}
            solution={`√10.80 ≈ ${pct(volatility(vti))}.`} />
        </Step>
        <Step n={4} title="Does another ticker change the risk?">
          <p>
            Covariance measures how two funds move together. For each month, multiply their two deviations
            from their own means. Sum those products and divide by 11.
            For VTI and VXUS the result is {cov.toFixed(3)} squared percentage points.
          </p>
          <p>
            Correlation divides covariance by both volatilities to put co-movement on a scale from −1 to +1.
            Near +1, the returns tend to rise and fall together. VTI and VOO scored {correlationUS}.
            For VTI and VXUS, {cov.toFixed(3)} ÷ ({volatility(vti).toFixed(3)} × {volatility(vxus).toFixed(3)}) gives about {correlationIntl}.
          </p>
          <p>
            Beta estimates how much a fund’s return tended to move per one percentage point move in VTI,
            using the slope across these twelve months. Divide covariance with VTI by VTI’s variance.
            VTI’s own beta is 1. VOO’s is {beta(voo).toFixed(3)}.
          </p>
          <AnswerInput unit="" label="Estimate VXUS’s beta against VTI using the figures above." answer={beta(vxus)}
            tolerance={0.01} hints={["Use the covariance for VTI and VXUS.", "Divide by 10.80."]}
            solution={`${cov.toFixed(3)} ÷ 10.80 ≈ ${beta(vxus).toFixed(2)}.`} />
        </Step>
        <Step n={5} title="Rebuild March 2025">
          <p>
            Each fund contributes its weight times its return. Mix A held half in each US fund.
            Its March return was 0.50 × ({pct(march25[0].pct)}) + 0.50 × ({pct(march25[1].pct)}) ≈ {pct(a[2])}.
            Mix B used 35% VTI, 35% VOO and 30% VXUS. VXUS gained {pct(march25[2].pct)}.
          </p>
          <AnswerInput label="What was B’s March return? Enter a loss with a minus sign." answer={b[2]} tolerance={0.015}
            hints={["B kept 70% in A and added 30% in VXUS.", "Calculate 0.70 × (−5.76) + 0.30 × 0.25."]}
            solution={`B returned ${pct(b[2])}. Both US funds fell, so shifting part of the mix outside the US softened that loss.`} />
        </Step>
        <Step n={6} title="Move the weight and compare">
          <p>
            Your test is to reduce both volatility and beta relative to A during 2025.
            Portfolio beta is the weighted average of fund betas. For B, 0.35 × 1 + 0.35 × {beta(voo).toFixed(3)} + 0.30 × {beta(vxus).toFixed(3)}
            {" "}gives {beta(b).toFixed(2)}. For volatility, calculate the standard deviation of the combined monthly returns.
            That includes how the funds moved together.
          </p>
          <Compare />
        </Step>
        <Step n={7} title="Try a second bad month">
          <p>
            Keep A and B unchanged. March 2026 was outside our twelve-month sample.
            Which mix do you think lost less that month?
          </p>
          <div className="flex flex-wrap gap-3">
            {["A", "B", "Same loss"].map(option => (
              <button type="button" key={option} aria-pressed={pick === option} onClick={() => setPick(option)}
                className="min-h-11 border border-[var(--ops-control-border)] px-5 aria-pressed:bg-[var(--ops-accent-soft)]">{option}</button>
            ))}
          </div>
          <div aria-live="polite">
            {pick && <div className="space-y-4">
              <p className={prompt}>
                {pick === "A" ? "You spotted the reversal." : "The ranking reversed."} A returned {pct(mix(march26, 0))} and B returned {pct(mix(march26, 0.3))}.
              </p>
              <p>Open the March 2026 filings for {march26.map(({ pct: value, report }, j) => (
                <span key={funds[j].symbol}>{j > 0 ? ", " : ""}
                  <a className={link} href={report.url} target="_blank" rel="noreferrer">{funds[j].symbol} {pct(value)}</a>
                </span>
              ))}.</p>
              <AnswerInput label="How many percentage points of B’s return came from VXUS? Include the sign." unit="" answer={marchContribution}
                tolerance={0.01} hints={["Use the 30% weight in B.", "Multiply −8.62 by 0.30."]}
                solution={`0.30 × (${march26[2].pct.toFixed(2)}) ≈ ${marchContribution.toFixed(2)} percentage points.`} />
              <p>
                A risk specific to one company is called idiosyncratic risk. Holding many companies can dilute it.
                Shared market risk is called systematic risk. All three funds fell together this month.
                The figures tell us how much each contributed, but they cannot identify what caused the declines.
              </p>
            </div>}
          </div>
        </Step>
        <Step n={8} title="Write down what would change your mind">
          <p>
            Compare A and B using one measure from 2025 and the second March result. Explain what you would
            check across a longer stretch of rising and falling markets before relying on one year of data.
          </p>
          <label className="block">
            <span className={prompt}>Your conclusion</span>
            <textarea className="mt-2 block w-full border border-[var(--ops-control-border)] bg-transparent p-3"
              rows={4} value={note} onChange={event => setNote(event.target.value)} />
          </label>
          <p className="text-[14px]">This note clears when you leave. Download it with the figures and filing links to keep a copy.</p>
          {note.trim() && <a className={link} href={"data:text/plain;charset=utf-8," + encodeURIComponent(copy)} download="fund-comparison.txt">Download my comparison</a>}
        </Step>
      </div>
      <div className="mt-12">
        <MasteryCheck title="Mastery check" passCount={4} onComplete={report} questions={questions} />
      </div>
      <div className="mt-12">
        <LessonSummary points={[
          "Use compounding to connect a return series to an ending balance.",
          "In 2025, VTI and VOO moved together closely. Mixing them changed monthly volatility only slightly.",
          "B had lower volatility and lower beta in 2025. It still lost more in March 2026.",
          "Twelve observations give a fragile estimate. Recheck a different period before drawing a broader conclusion.",
        ]} continueLabel="Continue to Portfolio Theory" continueHref="/lessons/portfolio-weights-returns" />
      </div>
      <div className="mt-8">
        <RRSourcePanel sources={[
          "MIT OpenCourseWare, Finance Theory I, Fall 2008, Andrew W. Lo, Lecture 12, Introduction to Risk and Return.",
          "Vanguard fund filings with the SEC, Form N-PORT, item B.5. Select any monthly fund return above for its source.",
          "Investing Studio built the two mixes for this exercise. Results reflect the given weights and period only.",
        ]} />
      </div>
    </RRLayout>
  );
}
