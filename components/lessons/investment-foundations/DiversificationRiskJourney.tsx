"use client";

import { useState } from "react";
import EquityRiskJourneyShell, {
  RiskChoice,
  RiskFeedback,
  RiskMetric,
  RiskPanel,
  RiskPrompt,
  type EquityRiskSceneProps,
} from "./EquityRiskJourneyShell";
import { cn } from "@/lib/utils";

const LESSON_SLUG = "if-3-2-why-diversification-changes-the-question";

const STEPS = [
  {
    label: "Outcomes",
    title: "Map return uncertainty",
    guide:
      "Expected return summarizes possible outcomes; variance describes how widely those possible returns spread around the expectation.",
    instruction: "Inspect all three returns to reveal the practice average.",
    next: "Build the portfolio",
  },
  {
    label: "Portfolio",
    title: "Combine different businesses",
    guide:
      "A portfolio is a collection of investments. Diversification spreads exposure across investments whose outcomes do not move exactly together.",
    instruction: "Add four Berkshire Hathaway holdings to your own comparison.",
    next: "Replay two quarters",
  },
  {
    label: "Replay",
    title: "Separate company risk from market risk",
    guide:
      "A company-specific shock can be diluted across other holdings. A market-wide shock reaches many holdings at the same time.",
    instruction: "Compare Apple with the four-stock portfolio in both quarters.",
    next: "Meet the marginal investor",
  },
  {
    label: "Price setter",
    title: "Identify the price-setting investor",
    guide:
      "The marginal investor is the investor whose trade sets the current price. Theory-based models assume this investor is diversified.",
    instruction: "Select the trade that sets the current market price.",
    next: "Diagnose the risk",
  },
  {
    label: "Diagnose",
    title: "Classify risk from portfolio evidence",
    guide:
      "Use the event and portfolio response together. The label follows from what caused the move and whether diversification softened it.",
    instruction: "Correctly classify all three events.",
    next: "Enter Lesson 3.3",
  },
] as const;

export default function DiversificationRiskJourney() {
  return (
    <EquityRiskJourneyShell
      lessonSlug={LESSON_SLUG}
      ariaLabel="Guided Lesson 3.2 diversification journey"
      steps={STEPS}
      renderStep={(step, onComplete) => {
        if (step === 0) return <OutcomeSpreadScene onComplete={onComplete} />;
        if (step === 1) return <PortfolioBuildScene onComplete={onComplete} />;
        if (step === 2) return <ShockLabScene onComplete={onComplete} />;
        if (step === 3) return <MarginalInvestorScene onComplete={onComplete} />;
        return <RiskDiagnosisScene onComplete={onComplete} />;
      }}
      nextLesson={{
        href: "/lessons/if-3-3-what-beta-measures",
        label: "Continue to Lesson 3.3",
      }}
    />
  );
}

const OUTCOME_NODES = [
  { id: "weak", label: "Fiscal 2022", probability: "25%", value: "+3%" },
  { id: "normal", label: "Fiscal 2023", probability: "50%", value: "+15%" },
  { id: "strong", label: "Fiscal 2024", probability: "25%", value: "+34%" },
] as const;

function OutcomeSpreadScene({ onComplete }: EquityRiskSceneProps) {
  const [seen, setSeen] = useState<string[]>([]);
  const inspect = (id: string) => {
    if (seen.includes(id)) return;
    const next = [...seen, id];
    setSeen(next);
    if (next.length === OUTCOME_NODES.length) onComplete();
  };
  return (
    <div>
      <RiskPanel className="border-accent-cyan/20 bg-accent-cyan/[0.035]">
        <div className="grid gap-4 lg:grid-cols-3">
          <div>
            <div className="font-semibold text-white">Possible return</div>
            <p className="mt-1 text-sm leading-6 text-slate-300">
              A return that could occur under one future scenario.
            </p>
          </div>
          <div>
            <div className="font-semibold text-white">Expected return</div>
            <p className="mt-1 text-sm leading-6 text-slate-300">
              The probability-weighted average of the possible returns.
            </p>
          </div>
          <div>
            <div className="font-semibold text-white">Variance</div>
            <p className="mt-1 text-sm leading-6 text-slate-300">
              A measure of how widely possible returns spread around the expectation.
            </p>
          </div>
        </div>
      </RiskPanel>
      <RiskPrompt>
        Replay three annual returns from <a href="https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Apple’s performance table</a>, rounded to whole percentages. For this exercise only, give the middle result twice the weight of each of the others. A different set of probabilities would change the average.
      </RiskPrompt>
      <RiskPanel className="mt-5 relative overflow-hidden py-8">
        <div className="absolute left-6 right-6 top-1/2 h-px bg-white/15" />
        <div className="relative grid gap-3 sm:grid-cols-3">
          {OUTCOME_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => inspect(node.id)}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors",
                seen.includes(node.id)
                  ? "border-accent-green/40 bg-accent-green/[0.06]"
                  : "border-white/10 bg-white/[0.03] hover:border-accent-cyan/40",
              )}
            >
              <div className="text-xs text-slate-500">{node.probability} probability</div>
              <div className="mt-1 text-sm font-semibold text-white">{node.label}</div>
              <div className="mt-3 text-3xl font-semibold tabular-nums text-accent-cyan">
                {node.value}
              </div>
            </button>
          ))}
        </div>
        {seen.length === OUTCOME_NODES.length && (
          <RiskFeedback correct>
            25% × 3% + 50% × 15% + 25% × 34% = 16.75%. Variance captures how far these outcomes spread around that average. Treat the result as practice with weights.
          </RiskFeedback>
        )}
      </RiskPanel>
    </div>
  );
}

const COMPANIES = [
  ["apple", "Apple", "Devices and services"],
  ["amex", "American Express", "Card payments"],
  ["bank", "Bank of America", "Banking"],
  ["coke", "Coca-Cola", "Beverages"],
] as const;

function PortfolioBuildScene({ onComplete }: EquityRiskSceneProps) {
  const [holdings, setHoldings] = useState<string[]>([]);
  const add = (id: string) => {
    if (holdings.includes(id)) return;
    const next = [...holdings, id];
    setHoldings(next);
    if (next.length === COMPANIES.length) onComplete();
  };
  return (
    <div>
      <RiskPanel className="border-accent-amber/25 bg-accent-amber/[0.04]">
        <div className="ops-caption text-[12px] text-accent-amber">Direct definition</div>
        <p className="ops-definition mt-2 text-[17px] leading-7 text-white">
          Diversification combines investments whose outcomes do not move
          exactly together, reducing the portfolio’s dependence on any one company.
        </p>
      </RiskPanel>
      <RiskPrompt>
        Pick four companies Berkshire Hathaway held. For this exercise put 25% in each. Berkshire held them in different proportions and owned other businesses too.
      </RiskPrompt>
      <RiskPanel className="mt-5 relative overflow-hidden">
        <svg
          viewBox="0 0 520 190"
          className="h-auto w-full"
          aria-label={`${holdings.length} of 4 companies in the comparison`}
        >
          <circle cx="260" cy="95" r="42" fill="rgba(251,191,36,.10)" stroke="rgba(251,191,36,.55)" />
          <text x="260" y="91" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700">Equal</text>
          <text x="260" y="110" textAnchor="middle" fill="#fbbf24" fontSize="12">weights</text>
          {COMPANIES.map(([id], index) => {
            const positions = [[70,50],[450,50],[70,150],[450,150]];
            const [x, y] = positions[index];
            const added = holdings.includes(id);
            return (
              <g key={id}>
                <line x1="260" y1="95" x2={x} y2={y} stroke={added ? "#22d3ee" : "rgba(255,255,255,.12)"} strokeWidth={added ? 2 : 1} />
                <circle cx={x} cy={y} r="18" fill={added ? "rgba(34,211,238,.14)" : "rgba(255,255,255,.04)"} stroke={added ? "#22d3ee" : "rgba(255,255,255,.18)"} />
              </g>
            );
          })}
        </svg>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANIES.map(([id, name, sector]) => (
            <button
              key={id}
              type="button"
              onClick={() => add(id)}
              disabled={holdings.includes(id)}
              className={cn(
                "rounded-xl border p-3 text-left",
                holdings.includes(id)
                  ? "border-accent-green/35 bg-accent-green/[0.06]"
                  : "border-white/10 bg-white/[0.025] hover:border-accent-cyan/40",
              )}
            >
              <div className="text-sm font-semibold text-white">{name}</div>
              <div className="mt-1 text-xs text-slate-500">{sector}</div>
              <div className="mt-2 text-xs text-accent-green">
                {holdings.includes(id) ? "✓ added" : "+ add holding"}
              </div>
            </button>
          ))}
        </div>
      </RiskPanel>
    </div>
  );
}

type CompanyId = (typeof COMPANIES)[number][0];
type Shock = "company" | "market";

// Each price is a Berkshire 13F holding value divided by its share count.
// Use quarter-specific prices. Apple's 2020 split falls between the two periods.
const PRICES: Record<Shock, Record<CompanyId, [number, number]>> = {
  company: { apple: [192.53, 171.48], amex: [187.34, 227.69], bank: [33.67, 37.92], coke: [58.93, 61.18] },
  market: { apple: [293.65, 254.29], amex: [124.49, 85.61], bank: [35.22, 21.23], coke: [55.35, 44.25] },
};

function priceMove(shock: Shock, id: CompanyId): number {
  const [start, end] = PRICES[shock][id];
  return (end / start - 1) * 100;
}

/** The portfolio is equal-weight, so its move is the plain average of the holdings' moves. */
function portfolioMove(shock: Shock): number {
  const moves = COMPANIES.map(([id]) => priceMove(shock, id));
  return moves.reduce((sum, move) => sum + move, 0) / moves.length;
}

/** −20 → "−20%", 1 → "+1%", −4.25 → "−4.3%". Uses a true minus sign. */
function formatMove(move: number): string {
  const rounded = Math.round(Math.abs(move) * 10) / 10;
  return `${move < 0 ? "−" : "+"}${rounded}%`;
}

export function ShockLabScene({ onComplete }: EquityRiskSceneProps) {
  const [active, setActive] = useState<Shock | "">("");
  const [tested, setTested] = useState<string[]>([]);
  const test = (shock: Shock) => {
    setActive(shock);
    if (tested.includes(shock)) return;
    const next = [...tested, shock];
    setTested(next);
    if (next.length === 2) onComplete();
  };
  return (
    <div>
      <RiskPrompt>
        What if you held only Apple? Compare each January–March price move with an equal starting stake in all four stocks. We exclude dividends and fees. Prices alone cannot identify the cause of a move.
      </RiskPrompt>
      <details className="mt-3 text-sm leading-6">
        <summary className="cursor-pointer">Check the prices in Berkshire’s filings</summary>
        <p className="mt-2">For each company, divide the largest reported holding’s value by the number of shares in that row. The earlier filings give values in thousands of dollars. Multiply by 1,000 first. Compare the two prices within each quarter.</p>
        <p>2024 · <a href="https://www.sec.gov/Archives/edgar/data/1067983/000095012324002518/xslForm13F_X02/30197.xml" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Dec 31, 2023</a> → <a href="https://www.sec.gov/Archives/edgar/data/1067983/000095012324005622/xslForm13F_X02/32398.xml" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Mar 31, 2024</a></p>
        <p>2020 · <a href="https://www.sec.gov/Archives/edgar/data/1067983/000095012320002466/xslForm13F_X01/form13fInfoTable.xml" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Dec 31, 2019</a> → <a href="https://www.sec.gov/Archives/edgar/data/1067983/000095012320005345/xslForm13F_X01/form13fInfoTable.xml" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Mar 31, 2020</a></p>
      </details>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => test("company")}
          className={cn(
            "rounded-full border px-4 py-2 text-sm",
            active === "company"
              ? "border-accent-red/50 bg-accent-red/10 text-accent-red"
              : "border-white/15 text-slate-300",
          )}
        >
          Q1 2024 · Apple falls alone
        </button>
        <button
          type="button"
          onClick={() => test("market")}
          className={cn(
            "rounded-full border px-4 py-2 text-sm",
            active === "market"
              ? "border-accent-red/50 bg-accent-red/10 text-accent-red"
              : "border-white/15 text-slate-300",
          )}
        >
          Q1 2020 · All four fall
        </button>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-4">
        {COMPANIES.map(([id, name]) => {
          const move = active ? priceMove(active, id) : null;
          const hit = move !== null && move < 0;
          return (
            <div
              key={id}
              className={cn(
                "rounded-xl border p-4 text-center transition-colors",
                hit
                  ? "border-accent-red/35 bg-accent-red/[0.06]"
                  : "border-accent-green/25 bg-accent-green/[0.04]",
              )}
            >
              <div className={cn("mx-auto h-5 w-5 rounded-full", hit ? "bg-accent-red" : "bg-accent-green")} />
              <div className="mt-3 text-xs text-slate-300">{name}</div>
              <div className={cn("mt-1 text-xl font-semibold tabular-nums", hit ? "text-accent-red" : "text-accent-green")}>
                {move === null ? "—" : formatMove(move)}
              </div>
            {active && <p className="mt-2 text-xs tabular-nums">${PRICES[active][id][0].toFixed(2)} → ${PRICES[active][id][1].toFixed(2)}</p>}
            </div>
          );
        })}
      </div>
      {active && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <RiskMetric label="Apple move" value={formatMove(priceMove(active, "apple"))} tone="red" />
          <RiskMetric label="Portfolio move" value={formatMove(portfolioMove(active))} tone={active === "company" ? "amber" : "red"} />
        </div>
      )}
      {active && (
        <RiskFeedback correct>
          {active === "company"
            ? "Apple fell 10.9% while each of the other three rose. A $100 investment split equally ended near $106.76, versus $89.07 in Apple alone."
            : "All four fell. The $100 portfolio ended near $73.90, even below Apple alone at $86.60. Mixing companies still leaves you exposed to broad declines."}
        </RiskFeedback>
      )}
    </div>
  );
}

function MarginalInvestorScene({ onComplete }: EquityRiskSceneProps) {
  const [answer, setAnswer] = useState("");
  const correct = answer === "fund";
  const choose = (value: string) => {
    setAnswer(value);
    if (value === "fund") onComplete();
  };
  return (
    <div>
      <RiskPanel className="border-accent-amber/25 bg-accent-amber/[0.04]">
        <div className="ops-caption text-[12px] text-accent-amber">Direct definition</div>
        <p className="ops-definition mt-2 text-[17px] leading-7 text-white">
          The marginal investor is the investor whose trade sets the current
          market price. CAPM assumes that price-setting investor is diversified.
        </p>
      </RiskPanel>
      <RiskPrompt>
        Berkshire’s report lets you estimate Apple’s quarter-end price. It does not identify the last buyer. Which order could establish a new last-traded price?
      </RiskPrompt>
      <RiskPanel className="mt-5">
        <div className="space-y-2">
          <RiskChoice selected={answer === "founder"} incorrect={answer === "founder"} onClick={() => choose("founder")}>
            A long-term shareholder holding existing shares without trading.
          </RiskChoice>
          <RiskChoice selected={answer === "student"} incorrect={answer === "student"} onClick={() => choose("student")}>
            A buy order waiting for a lower price.
          </RiskChoice>
          <RiskChoice selected={answer === "fund"} correct={correct} onClick={() => choose("fund")}>
            A buy order that has just matched a seller and traded.
          </RiskChoice>
        </div>
        {answer && (
          <RiskFeedback correct={correct}>
            {correct
              ? "An executed trade establishes a new last sale. The model assumes a diversified investor at that margin."
              : "Look for the order that actually led to a trade."}
          </RiskFeedback>
        )}
      </RiskPanel>
    </div>
  );
}

const DIAGNOSES = [
  {
    id: "plant",
    prompt: "Apple warned of lower shipments of two iPhone models due to production constraints at one assembly site in November 2022. Focus on this specific production bottleneck.",
    answer: "company",
  },
  {
    id: "recession",
    prompt: "The broad market sells off, and all four stocks in the first quarter of 2020 comparison lose value.",
    answer: "market",
  },
  {
    id: "approval",
    prompt: "Valaris delays interest on its own two bond issues in July 2020. Focus on the company’s payment decision.",
    answer: "company",
  },
] as const;

function RiskDiagnosisScene({ onComplete }: EquityRiskSceneProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const choose = (id: string, value: string) => {
    const next = { ...answers, [id]: value };
    setAnswers(next);
    if (DIAGNOSES.every((item) => next[item.id] === item.answer)) onComplete();
  };
  const allAnswered = Object.keys(answers).length === DIAGNOSES.length;
  const correct = DIAGNOSES.every((item) => answers[item.id] === item.answer);
  return (
    <div>
      <RiskPrompt>
        Classify the source of each risk. See <a href="https://www.apple.com/newsroom/2022/11/update-on-supply-of-iphone-14-pro-and-iphone-14-pro-max/" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Apple’s production update</a> and <a href="https://www.sec.gov/Archives/edgar/data/314808/000031480820000134/a8k-forbearanceagreeme.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Valaris’s filing</a> for the details.
      </RiskPrompt>
      <div className="mt-5 space-y-4">
        {DIAGNOSES.map((item, index) => (
          <RiskPanel key={item.id}>
            <div className="text-xs text-slate-500">Event {index + 1}</div>
            <p className="mt-2 font-semibold leading-6 text-white">{item.prompt}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[
                ["company", "Company-specific risk"],
                ["market", "Market risk"],
              ].map(([value, label]) => (
                <RiskChoice
                  key={value}
                  selected={answers[item.id] === value}
                  correct={answers[item.id] === value && value === item.answer}
                  incorrect={answers[item.id] === value && value !== item.answer}
                  onClick={() => choose(item.id, value)}
                >
                  {label}
                </RiskChoice>
              ))}
            </div>
          </RiskPanel>
        ))}
      </div>
      {allAnswered && (
        <RiskFeedback correct={correct}>
          {correct
            ? "Company-specific shocks can be diversified; market risk remains shared across many holdings. Beta begins with that surviving market exposure."
            : "Check whether the cause belongs to one company or reaches many companies through a shared market force."}
        </RiskFeedback>
      )}
    </div>
  );
}
