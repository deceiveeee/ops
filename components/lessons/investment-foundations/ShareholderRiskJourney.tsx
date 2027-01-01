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

const LESSON_SLUG = "if-3-1-what-risk-means-for-a-shareholder";

const STEPS = [
  {
    label: "Define",
    title: "Start with uncertain outcomes",
    guide:
      "Risk is exposure to uncertain outcomes. Actual shareholder results can finish above or below what the investor expected.",
    instruction: "Open each of the three historical returns.",
    next: "Follow the shareholder claim",
  },
  {
    label: "Claim",
    title: "Find what belongs to shareholders",
    guide:
      "Equity is a residual claim. Follow a sale through expenses and taxes to see what the company earned for its owners.",
    instruction: "Trace $100 of sales through Apple’s income statement.",
    next: "Open the risk lenses",
  },
  {
    label: "Lens",
    title: "Ask three different risk questions",
    guide:
      "Equity risk has three independent dimensions. Open each lens before using any of them to classify evidence.",
    instruction: "Open all three paired risk lenses.",
    next: "Compare price and cash flow",
  },
  {
    label: "Compare",
    title: "Let two risk lenses disagree",
    guide:
      "A stable dividend can coexist with a changing stock price. Use the evidence to describe both risks separately.",
    instruction: "Choose the statement supported by both the dividend and price evidence.",
    next: "Build the risk map",
  },
  {
    label: "Map",
    title: "Complete the three-lens risk map",
    guide:
      "Classify each question with the definition already introduced. This map becomes the foundation for the rest of mission 4.",
    instruction: "Correctly answer all three lens questions.",
    next: "Enter Lesson 3.2",
  },
] as const;

export default function ShareholderRiskJourney() {
  return (
    <EquityRiskJourneyShell
      lessonSlug={LESSON_SLUG}
      ariaLabel="Guided Lesson 3.1 shareholder-risk journey"
      steps={STEPS}
      renderStep={(step, onComplete) => {
        if (step === 0) return <OutcomeScene onComplete={onComplete} />;
        if (step === 1) return <ResidualClaimScene onComplete={onComplete} />;
        if (step === 2) return <RiskLensScene onComplete={onComplete} />;
        if (step === 3) return <PriceCashFlowScene onComplete={onComplete} />;
        return <RiskMapScene onComplete={onComplete} />;
      }}
      nextLesson={{
        href: "/lessons/if-3-2-why-diversification-changes-the-question",
        label: "Continue to Lesson 3.2",
      }}
    />
  );
}

const OUTCOMES = [
  {
    id: "down",
    label: "Fiscal 2022",
    result: "+3%",
    meaning: "The $100 investment ended at $103. It gained money but fell below the exercise’s 16.75% expectation.",
    tone: "red",
  },
  {
    id: "base",
    label: "Fiscal 2023",
    result: "+15%",
    meaning: "The value rose from $103 to $118. Divide the $15 gain by $103 to get about 15%. It was also below the model’s average.",
    tone: "amber",
  },
  {
    id: "up",
    label: "Fiscal 2024",
    result: "+34%",
    meaning: "From $118 to $158, the $40 gain was about 34%. Upside surprises count toward total risk too.",
    tone: "green",
  },
] as const;

function OutcomeScene({ onComplete }: EquityRiskSceneProps) {
  const [inspected, setInspected] = useState<string[]>([]);
  const [active, setActive] = useState<(typeof OUTCOMES)[number]>(OUTCOMES[1]);
  const inspect = (outcome: (typeof OUTCOMES)[number]) => {
    setActive(outcome);
    if (inspected.includes(outcome.id)) return;
    const next = [...inspected, outcome.id];
    setInspected(next);
    if (next.length === OUTCOMES.length) onComplete();
  };

  return (
    <div>
      <RiskPanel className="border-accent-amber/25 bg-accent-amber/[0.04]">
        <div className="ops-caption text-[12px] text-accent-amber">
          Direct definition
        </div>
        <p className="ops-definition mt-2 text-[17px] leading-7 text-white">
          Risk is exposure to uncertain outcomes. An expected return is the
          probability-weighted average of possible results. Your actual return is the one you earn.
        </p>
      </RiskPanel>
      <RiskPrompt>
        In <a href="https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Apple’s stock performance table</a>, $100 invested in September 2021 grew to $103, $118 and $158 over the next three fiscal years with dividends reinvested. Replay those rounded annual returns with practice weights of 25%, 50% and 25%. The weighted average is 16.75%. This small sample leaves out possible losses.
      </RiskPrompt>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <RiskPanel>
          <div className="grid gap-3 sm:grid-cols-3">
            {OUTCOMES.map((outcome) => (
              <button
                key={outcome.id}
                type="button"
                onClick={() => inspect(outcome)}
                className={cn(
                  "rounded-xl border p-4 text-left transition-colors",
                  active.id === outcome.id
                    ? "border-accent-cyan/50 bg-accent-cyan/[0.08]"
                    : "border-white/10 bg-white/[0.025] hover:border-white/25",
                )}
              >
                <div className="text-xs text-slate-500">{outcome.label}</div>
                <div className="mt-2 text-2xl font-semibold tabular-nums text-white">
                  {outcome.result}
                </div>
                {inspected.includes(outcome.id) && (
                  <div className="mt-2 text-xs text-accent-green">✓ inspected</div>
                )}
              </button>
            ))}
          </div>
          <div className="relative mt-6 h-2 rounded-full bg-white/10">
            <div className="absolute left-[8%] top-1/2 h-5 w-px -translate-y-1/2 bg-accent-red" />
            <div className="absolute left-[46%] top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-accent-amber" />
            <div className="absolute right-[8%] top-1/2 h-5 w-px -translate-y-1/2 bg-accent-green" />
          </div>
          <div className="mt-3 flex justify-between text-[12px] text-slate-500">
            <span>Below</span>
            <span>Mean 16.75%</span>
            <span>Above</span>
          </div>
        </RiskPanel>
        <RiskPanel className="border-accent-cyan/20 bg-accent-cyan/[0.035]">
          <div className="ops-caption text-[12px] text-accent-cyan">
            {active.label}
          </div>
          <div className="mt-2 text-4xl font-semibold tabular-nums text-white">
            {active.result}
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">{active.meaning}</p>
          <div className="mt-5 text-xs text-slate-500">
            {inspected.length} of {OUTCOMES.length} outcomes inspected
          </div>
        </RiskPanel>
      </div>
    </div>
  );
}

const CLAIMS = [
  {
    id: "operations",
    label: "Cost of sales",
    amount: "$51.21",
    explanation: "Apple recorded $245,232m of costs to deliver products and services. That works out to $51.21 for every $100 sold.",
  },
  {
    id: "expenses",
    label: "Other costs, net",
    amount: "$15.53",
    explanation: "Apple spent $75,539m on operating expenses such as engineering and marketing. Other net income of $1,174m offset part of that cost.",
  },
  {
    id: "taxes",
    amount: "$5.65",
    explanation: "Apple recorded $27,062m in income taxes. This is tax expense for the year, which can differ from the cash paid.",
    label: "Income taxes",
  },
  {
    id: "shareholders",
    label: "Net income",
    amount: "$27.60",
    explanation: "Apple earned $132,175m for shareholders. The company can retain some of these profits and distribute some to owners. The $27.60 is earnings per $100 of sales, before any decision about dividends.",
  },
] as const;

function ResidualClaimScene({ onComplete }: EquityRiskSceneProps) {
  const [inspected, setInspected] = useState<string[]>([]);
  const [active, setActive] = useState<(typeof CLAIMS)[number]>(CLAIMS[0]);
  const inspect = (claim: (typeof CLAIMS)[number]) => {
    setActive(claim);
    if (inspected.includes(claim.id)) return;
    const next = [...inspected, claim.id];
    setInspected(next);
    if (next.length === CLAIMS.length) onComplete();
  };
  return (
    <div>
      <RiskPanel className="border-accent-green/25 bg-accent-green/[0.04]">
        <div className="ops-caption text-[12px] text-accent-green">
          Direct definition
        </div>
        <p className="ops-definition mt-2 text-[17px] leading-7 text-white">
          Equity is a residual claim on a company’s earnings and cash flows.
          Lenders have a contractual claim. Owners have a claim on what remains after costs, interest and taxes. Earnings and cash paid to owners can differ.
        </p>
      </RiskPanel>
      <RiskPrompt>
        If you spent $100 across Apple’s mix of products and services, how much profit would that represent? Divide each line in <a href="https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Apple’s 2026 income statement</a> by $478,834m in sales and multiply by 100. Figures are rounded separately.
      </RiskPrompt>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <RiskPanel className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 terminal-grid opacity-20" />
          <div className="relative grid gap-2 sm:grid-cols-4">
            {CLAIMS.map((claim, index) => (
              <button
                key={claim.id}
                type="button"
                onClick={() => inspect(claim)}
                className={cn(
                  "relative rounded-xl border p-4 text-left transition-colors",
                  claim.id === "shareholders"
                    ? "border-accent-green/35 bg-accent-green/[0.06]"
                    : active.id === claim.id
                      ? "border-accent-cyan/40 bg-accent-cyan/[0.05]"
                      : "border-white/10 bg-white/[0.025]",
                )}
              >
                <div className="text-[12px] text-slate-500">Claim {index + 1}</div>
                <div className="mt-2 text-sm font-semibold text-white">{claim.label}</div>
                <div className="mt-3 text-2xl font-semibold tabular-nums text-white">
                  {claim.amount}
                </div>
                {index < CLAIMS.length - 1 && (
                  <span className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-accent-amber sm:block">
                    →
                  </span>
                )}
              </button>
            ))}
          </div>
        </RiskPanel>
        <RiskPanel className="border-accent-amber/20">
          <div className="ops-caption text-[12px] text-accent-amber">{active.label}</div>
          <div className="mt-2 text-3xl font-semibold tabular-nums text-white">
            {active.amount}
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">{active.explanation}</p>
          <div className="mt-4 text-xs text-slate-500">
            {inspected.length} of {CLAIMS.length} claims inspected
          </div>
        </RiskPanel>
      </div>
    </div>
  );
}

const LENSES = [
  {
    id: "price",
    title: "Price versus cash-flow risk",
    question: "Is the uncertainty in the traded price, the shareholder cash flows, or both?",
    example: "A stable dividend can coexist with a sharply changing stock price.",
  },
  {
    id: "downside",
    title: "Total versus downside risk",
    question: "Does the investor count every deviation, or only outcomes below a chosen target?",
    example: "A surprise gain increases total variability but is not a downside outcome relative to the target.",
  },
  {
    id: "portfolio",
    title: "Standalone versus portfolio-added risk",
    question: "Is the stock being judged alone, or by how it changes an existing portfolio?",
    example: "A volatile stock can add less risk when its outcomes differ from the investor's other holdings.",
  },
] as const;

function RiskLensScene({ onComplete }: EquityRiskSceneProps) {
  const [opened, setOpened] = useState<string[]>([]);
  const [active, setActive] = useState<(typeof LENSES)[number]>(LENSES[0]);
  const open = (lens: (typeof LENSES)[number]) => {
    setActive(lens);
    if (opened.includes(lens.id)) return;
    const next = [...opened, lens.id];
    setOpened(next);
    if (next.length === LENSES.length) onComplete();
  };
  return (
    <div>
      <RiskPrompt>
        Keep Apple constant and change only the question. Open all three
        lenses to see why “How risky is this stock?” needs a defined perspective.
      </RiskPrompt>
      <div className="mt-5 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-2">
          {LENSES.map((lens, index) => (
            <button
              key={lens.id}
              type="button"
              onClick={() => open(lens)}
              className={cn(
                "w-full rounded-xl border p-4 text-left transition-colors",
                active.id === lens.id
                  ? "border-accent-cyan/50 bg-accent-cyan/[0.07]"
                  : "border-white/10 bg-white/[0.025] hover:border-white/25",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-white">
                  {index + 1}. {lens.title}
                </div>
                {opened.includes(lens.id) && (
                  <span className="text-xs text-accent-green">✓ opened</span>
                )}
              </div>
            </button>
          ))}
        </div>
        <RiskPanel className="border-accent-cyan/20 bg-accent-cyan/[0.035]">
          <div className="ops-caption text-[12px] text-accent-cyan">Active lens</div>
          <h3 className="mt-2 text-xl font-semibold text-white">{active.title}</h3>
          <p className="mt-3 text-[15px] leading-6 text-slate-200">{active.question}</p>
          <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <div className="text-xs text-slate-500">Concrete example</div>
            <p className="mt-2 text-sm leading-6 text-slate-300">{active.example}</p>
          </div>
          <div className="mt-4 text-xs text-slate-500">
            {opened.length} of {LENSES.length} lenses opened
          </div>
        </RiskPanel>
      </div>
    </div>
  );
}

function PriceCashFlowScene({ onComplete }: EquityRiskSceneProps) {
  const [answer, setAnswer] = useState("");
  const correct = answer === "separate";
  const choose = (value: string) => {
    setAnswer(value);
    if (value === "separate") onComplete();
  };
  return (
    <div>
      <RiskPrompt>
        Apple paid $0.22 per share each quarter from April to December 2021. Compare the highest closing price in each quarter in <a href="https://www.sec.gov/Archives/edgar/data/895421/000183988224043568/ms5252_424b2-25593.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Morgan Stanley’s historical table</a>. What stayed steady?
      </RiskPrompt>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <RiskMetric label="Apr–Jun 2021" value="$136.96 high" detail="$0.22 dividend" tone="cyan" />
        <RiskMetric label="Jul–Sep 2021" value="$156.69 high" detail="$0.22 dividend" tone="cyan" />
        <RiskMetric label="Oct–Dec 2021" value="$180.33 high" detail="$0.22 dividend" tone="green" />
      </div>
      <RiskPanel className="mt-5">
        <div className="space-y-2">
          <RiskChoice
            selected={answer === "none"}
            incorrect={answer === "none"}
            onClick={() => choose("none")}
          >
            The stock has little price risk because its dividend is stable.
          </RiskChoice>
          <RiskChoice
            selected={answer === "separate"}
            correct={correct}
            onClick={() => choose("separate")}
          >
            The dividend stayed level across these quarters while the
            highest closing price moved substantially.
          </RiskChoice>
          <RiskChoice
            selected={answer === "same"}
            incorrect={answer === "same"}
            onClick={() => choose("same")}
          >
            Price risk and cash-flow risk must always move together.
          </RiskChoice>
        </div>
        {answer && (
          <RiskFeedback correct={correct}>
            {correct
              ? "The highest close rose by $43.37 from the second to fourth quarter while each dividend stayed at $0.22. Three payments cannot guarantee future dividends."
              : "Read the dividend series and the price highs separately. One stays fixed while the other changes."}
          </RiskFeedback>
        )}
      </RiskPanel>
    </div>
  );
}

const MAP_QUESTIONS = [
  {
    id: "q1",
    prompt: "Does a surprise gain count as uncertainty, even though it is favorable?",
    answer: "total",
    options: [
      ["total", "Yes under total risk; downside risk focuses on results below a target."],
      ["down", "No. Risk only includes negative outcomes."],
    ],
  },
  {
    id: "q2",
    prompt: "Which lens asks how Apple changes a fund that already holds other stocks?",
    answer: "portfolio",
    options: [
      ["standalone", "Standalone risk"],
      ["portfolio", "Portfolio-added risk"],
    ],
  },
  {
    id: "q3",
    prompt: "A dividend is steady while price changes sharply. Which conclusion follows?",
    answer: "different",
    options: [
      ["same", "Cash-flow risk and price risk are identical."],
      ["different", "The cash-flow and price lenses can give different answers."],
    ],
  },
] as const;

function RiskMapScene({ onComplete }: EquityRiskSceneProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const correct = MAP_QUESTIONS.every((q) => answers[q.id] === q.answer);
  const choose = (id: string, value: string) => {
    const next = { ...answers, [id]: value };
    setAnswers(next);
    if (MAP_QUESTIONS.every((q) => next[q.id] === q.answer)) onComplete();
  };
  return (
    <div>
      <RiskPrompt>
        Complete the map using only definitions and examples already practiced.
      </RiskPrompt>
      <div className="mt-5 space-y-4">
        {MAP_QUESTIONS.map((question, index) => (
          <RiskPanel key={question.id}>
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-accent-amber/30 bg-accent-amber/10 text-xs text-accent-amber">
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-semibold leading-6 text-white">{question.prompt}</p>
                <div className="mt-3 grid gap-2">
                  {question.options.map(([value, label]) => (
                    <RiskChoice
                      key={value}
                      selected={answers[question.id] === value}
                      correct={answers[question.id] === value && value === question.answer}
                      incorrect={answers[question.id] === value && value !== question.answer}
                      onClick={() => choose(question.id, value)}
                    >
                      {label}
                    </RiskChoice>
                  ))}
                </div>
              </div>
            </div>
          </RiskPanel>
        ))}
      </div>
      {Object.keys(answers).length === MAP_QUESTIONS.length && (
        <RiskFeedback correct={correct}>
          {correct
            ? "The three dimensions are now defined independently. The next lesson asks which risk survives inside a portfolio."
            : "One or more answers conflicts with the lens definition. Reopen the evidence in that question."}
        </RiskFeedback>
      )}
    </div>
  );
}
