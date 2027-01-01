"use client";

import { useState } from "react";
import BondJourneyShell, {
  BondChoice,
  BondFeedback,
  BondPanel,
  Metric,
  MissionPrompt,
  type BondSceneProps,
} from "./BondJourneyShell";
import { cn } from "@/lib/utils";

const LESSON_SLUG = "if-2-4-default-risk-can-the-issuer-deliver";

const STEPS = [
  {
    label: "Define",
    title: "Locate default risk in the promise",
    guide:
      "The payment timeline shows what the issuer promises. Default analysis asks whether the issuer can actually deliver those cash flows.",
    instruction: "Open the July 2020 payment record.",
    next: "Test payment capacity",
  },
  {
    label: "Capacity",
    title: "Run cash through fixed commitments",
    guide:
      "Operating cash flow supplies the money available to meet obligations. Fixed commitments claim part of that cash before the issuer has flexibility.",
    instruction: "Move from Apple’s 2024 cash flow statement to 2025.",
    next: "Trace the three drivers",
  },
  {
    label: "Drivers",
    title: "Test what changes default risk",
    guide:
      "Default risk depends on cash-flow capacity, cash-flow stability, and the size of fixed commitments. Trace one event through each driver.",
    instruction: "Inspect all three cause-and-effect chains.",
    next: "Build the rating evidence file",
  },
  {
    label: "Rating",
    title: "Turn evidence into a credit opinion",
    guide:
      "A credit rating summarizes an agency’s estimate of default risk using financial ratios and qualitative evidence.",
    instruction: "Add every relevant evidence source to the rating file.",
    next: "Make the credit judgment",
  },
  {
    label: "Judge",
    title: "Compare the cash left after debt repayments",
    guide:
      "Look at cash from operations across two years. Then deduct the long-term debt repaid in the second year to see how much remained.",
    instruction: "Choose an issuer and support the choice with the strongest evidence.",
    next: "Enter Lesson 2.5",
  },
] as const;

export default function DefaultRiskJourney() {
  return (
    <BondJourneyShell
      lessonSlug={LESSON_SLUG}
      ariaLabel="Guided Lesson 2.4 default-risk journey"
      steps={STEPS}
      renderStep={(step, onComplete) => {
        if (step === 0) return <DefaultDefinitionScene onComplete={onComplete} />;
        if (step === 1) return <CashMachineScene onComplete={onComplete} />;
        if (step === 2) return <DefaultDriversScene onComplete={onComplete} />;
        if (step === 3) return <RatingEvidenceScene onComplete={onComplete} />;
        return <CreditJudgmentScene onComplete={onComplete} />;
      }}
      nextLesson={{
        href: "/lessons/if-2-5-from-credit-rating-to-bond-price",
        label: "Continue to Lesson 2.5",
      }}
    />
  );
}

function DefaultDefinitionScene({ onComplete }: BondSceneProps) {
  const [opened, setOpened] = useState(false);
  const open = () => {
    setOpened(true);
    onComplete();
  };
  return (
    <div>
      <BondPanel className="border-accent-red/25 bg-accent-red/[0.04]">
        <div className="ops-caption text-[12px] text-accent-red">
          Direct definition
        </div>
        <p className="ops-definition mt-2 text-[17px] leading-7 text-white">
          Default risk is the possibility that an issuer misses some or all of
          the payments promised by a bond.
        </p>
      </BondPanel>
      <MissionPrompt>
        On July 15, 2020, offshore driller Valaris owed interest on two bonds. Its <a href="https://www.sec.gov/Archives/edgar/data/314808/000031480820000134/a8k-forbearanceagreeme.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">SEC filing</a> disclosed both the amounts due and what happened next.
      </MissionPrompt>
      <BondPanel className="mt-5">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <div className="ops-caption text-[12px] text-slate-500">Issuer</div>
            <div className="mt-1 font-semibold text-white">Valaris</div>
            <div className="mt-3 text-sm text-slate-300">About $7.6m + $11.7m due</div>
          </div>
          <div className="text-center text-xl text-accent-amber" aria-hidden>→</div>
          <div
            className={cn(
              "rounded-xl border p-4 transition-colors",
              opened
                ? "border-accent-red/40 bg-accent-red/[0.07]"
                : "border-white/10 bg-white/[0.025]",
            )}
          >
            <div className="ops-caption text-[12px] text-slate-500">Bondholder</div>
            <div className="mt-1 font-semibold text-white">Holders of both issues</div>
            <div className={cn("mt-3 text-sm", opened ? "text-accent-red" : "text-slate-300")}>
              {opened ? "No interest paid that day" : "About $19.3m expected"}
            </div>
          </div>
        </div>
        {!opened ? (
          <button
            type="button"
            onClick={open}
            className="mt-5 rounded-full border border-accent-red/40 bg-accent-red/10 px-5 py-2.5 text-sm font-semibold text-accent-red"
          >
            Reveal the July 15 payment →
          </button>
        ) : (
          <BondFeedback correct>
            Valaris chose to delay both payments. The contracts allowed a 30-day grace period. Bondholders missed their expected cash on the due date even though a formal event of default had yet to occur.
          </BondFeedback>
        )}
      </BondPanel>
    </div>
  );
}

function CashMachineScene({ onComplete }: BondSceneProps) {
  const [stressed, setStressed] = useState(false);
  const operatingCash = stressed ? 111482 : 118254;
  const commitments = stressed ? 10932 : 9958;
  const cushion = operatingCash - commitments;
  const stress = () => {
    setStressed(true);
    onComplete();
  };
  return (
    <div>
      <BondPanel className="border-accent-cyan/20 bg-accent-cyan/[0.035]">
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <div className="font-semibold text-white">Operating cash flow</div>
            <p className="mt-1 text-sm leading-6 text-slate-300">
              Cash generated by the issuer’s core operations that can support
              its financial obligations.
            </p>
          </div>
          <div>
            <div className="font-semibold text-white">Fixed commitments</div>
            <p className="mt-1 text-sm leading-6 text-slate-300">
              Contractual obligations, including interest and principal, that
              claim cash on scheduled dates.
            </p>
          </div>
        </div>
      </BondPanel>
      <MissionPrompt>
        Start with <a href="https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Apple’s cash flow statements</a>. Subtract term debt repaid from operating cash. This narrow measure leaves out other uses of cash. Apple already counts interest paid in operating cash flow. All figures are in millions of dollars.
      </MissionPrompt>
      <BondPanel className="mt-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <Metric label={stressed ? "2025 operating cash" : "2024 operating cash"} value={`$${operatingCash.toLocaleString("en-US")}m`} tone={stressed ? "red" : "green"} />
          <Metric label="Term debt repaid" value={`$${commitments.toLocaleString("en-US")}m`} />
          <Metric label="Cash left" value={`$${cushion.toLocaleString("en-US")}m`} tone={stressed ? "red" : "green"} />
        </div>
        <div className="mt-6 h-5 overflow-hidden rounded-full bg-white/10">
          <div
            className={cn(
              "h-full rounded-full transition-[width,background-color] duration-500",
              stressed ? "bg-accent-red/70" : "bg-accent-green/70",
            )}
            style={{ width: `${(cushion / 108296) * 100}%` }}
          />
        </div>
        {!stressed ? (
          <button
            type="button"
            onClick={stress}
            className="mt-5 rounded-full border border-accent-red/40 bg-accent-red/10 px-5 py-2.5 text-sm font-semibold text-accent-red"
          >
            See fiscal 2025 →
          </button>
        ) : (
          <BondFeedback correct>
            In 2025, Apple generated $6,772m less and repaid $974m more. Its cushion fell from $108,296m to $100,550m. For a credit decision you would also check cash reserves and upcoming due dates.
          </BondFeedback>
        )}
      </BondPanel>
    </div>
  );
}

const DRIVER_CASES = [
  {
    id: "capacity",
    title: "Cash-flow capacity",
    definition: "More operating cash relative to obligations supports payment capacity.",
    event: "Apple’s operating cash rose from $111,482m in fiscal 2025 to $145,097m in 2026.",
    effect: "If all required payments stayed the same, more cash would be available to cover them.",
  },
  {
    id: "stability",
    title: "Cash-flow stability",
    definition: "Steadier operating cash makes scheduled payments easier to plan and fund.",
    event: "Apple’s operating cash fell in 2025 and rebounded in 2026.",
    effect: "A lender checks several years. Using only the best year could overstate how dependable future payments will be.",
  },
  {
    id: "commitments",
    title: "Fixed commitments",
    definition: "Larger contractual payments consume more of the issuer’s available cash.",
    event: "Apple repaid $12,396m of term debt in 2026, up from $10,932m in 2025.",
    effect: "The larger repayment used an extra $1,464m. In this case, operating cash grew by more, so the overall cushion rose.",
  },
] as const;

function DefaultDriversScene({ onComplete }: BondSceneProps) {
  const [opened, setOpened] = useState<string[]>([]);
  const open = (id: string) => {
    if (opened.includes(id)) return;
    const next = [...opened, id];
    setOpened(next);
    if (next.length === DRIVER_CASES.length) onComplete();
  };
  return (
    <div>
      <MissionPrompt>
        Read the three changes in <a href="https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Apple’s 2026 report</a>. For each one, ask what would happen if the other numbers stayed fixed.
      </MissionPrompt>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {DRIVER_CASES.map((item) => (
          <BondPanel key={item.id}>
            <div className="ops-caption text-[12px] text-accent-amber">Driver</div>
            <h3 className="mt-2 font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{item.definition}</p>
            <button
              type="button"
              onClick={() => open(item.id)}
              className="mt-4 w-full rounded-xl border border-white/15 bg-white/[0.03] px-3 py-2.5 text-left text-sm font-semibold text-white"
            >
              {opened.includes(item.id) ? "✓ Chain traced" : "Trace the event →"}
            </button>
            {opened.includes(item.id) && (
              <div className="mt-4 border-l border-accent-amber/30 pl-3 text-sm leading-5">
                <div className="text-white">{item.event}</div>
                <div className="mt-2 text-slate-400">↓</div>
                <div className="mt-2 text-slate-300">{item.effect}</div>
              </div>
            )}
          </BondPanel>
        ))}
      </div>
    </div>
  );
}

const RATING_EVIDENCE = [
  {
    id: "cash",
    title: "Operating cash flow",
    note: "Shows the cash available to support obligations.",
  },
  {
    id: "stability",
    title: "Cash-flow stability",
    note: "Shows how dependable that capacity has been.",
  },
  {
    id: "commitments",
    title: "Fixed commitments",
    note: "Shows how much cash is already contractually claimed.",
  },
  {
    id: "qualitative",
    title: "Industry and management evidence",
    note: "Adds information about competition, business conditions, and financial policy.",
  },
] as const;

function RatingEvidenceScene({ onComplete }: BondSceneProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const add = (id: string) => {
    if (selected.includes(id)) return;
    const next = [...selected, id];
    setSelected(next);
    if (next.length === RATING_EVIDENCE.length) onComplete();
  };
  return (
    <div>
      <BondPanel className="border-accent-amber/25 bg-accent-amber/[0.04]">
        <div className="ops-caption text-[12px] text-accent-amber">
          Direct definition
        </div>
        <p className="ops-definition mt-2 text-[17px] leading-7 text-white">
          A credit rating is a rating agency’s estimate of an issuer’s credit
          risk based on financial ratios and qualitative evidence.
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Ratings are estimates. Agencies can make mistakes, and some bonds do
          not have a rating.
        </p>
      </BondPanel>
      <MissionPrompt>
        Add every relevant source of evidence to a credit review of Apple.
      </MissionPrompt>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {RATING_EVIDENCE.map((item) => {
          const added = selected.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => add(item.id)}
              className={cn(
                "rounded-2xl border p-4 text-left transition-colors",
                added
                  ? "border-accent-green/40 bg-accent-green/[0.07]"
                  : "border-white/10 bg-white/[0.025] hover:border-white/25",
              )}
            >
              <div className={cn("font-semibold", added ? "text-accent-green" : "text-white")}>
                {added ? "✓ " : "+ "}{item.title}
              </div>
              <div className="mt-2 text-sm leading-5 text-slate-400">{item.note}</div>
            </button>
          );
        })}
      </div>
      {selected.length === RATING_EVIDENCE.length && (
        <BondFeedback correct>
          The rating file combines quantitative financial capacity with
          qualitative evidence about how that capacity could change.
        </BondFeedback>
      )}
    </div>
  );
}

function CreditJudgmentScene({ onComplete }: BondSceneProps) {
  const [issuer, setIssuer] = useState<string | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const issuerCorrect = issuer === "amazon";
  const reasonCorrect = reason === "cushion";
  const answerIssuer = (value: string) => {
    setIssuer(value);
    if (value === "amazon" && reasonCorrect) onComplete();
  };
  const answerReason = (value: string) => {
    setReason(value);
    if (value === "cushion" && issuerCorrect) onComplete();
  };
  return (
    <div>
      <MissionPrompt>
        Compare <a href="https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Amazon</a> and <a href="https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Apple</a> using their fiscal 2024 and 2025 cash flow statements. Figures are in millions. Amazon’s year ends in December and Apple’s in September. Use only long-term or term debt repayments here. Leases and other cash needs require a separate check.
      </MissionPrompt>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <BondPanel>
          <div className="ops-caption text-[12px] text-accent-cyan">Amazon</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Metric label="2024 cash" value="$115,877" />
            <Metric label="2025 cash" value="$139,514" tone="green" />
            <Metric label="2025 repaid" value="$5,021" />
          </div>
        </BondPanel>
        <BondPanel>
          <div className="ops-caption text-[12px] text-accent-amber">Apple</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Metric label="2024 cash" value="$118,254" />
            <Metric label="2025 cash" value="$111,482" />
            <Metric label="2025 repaid" value="$10,932" />
          </div>
        </BondPanel>
      </div>

      <BondPanel className="mt-4">
        <h3 className="font-semibold text-white">
          Which company had more operating cash left after the 2025 repayments shown?
        </h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <BondChoice
            selected={issuer === "amazon"}
            correct={issuerCorrect}
            onClick={() => answerIssuer("amazon")}
          >
            Amazon
          </BondChoice>
          <BondChoice
            selected={issuer === "apple"}
            incorrect={issuer === "apple"}
            onClick={() => answerIssuer("apple")}
          >
            Apple
          </BondChoice>
        </div>
      </BondPanel>

      <BondPanel className="mt-4">
        <h3 className="font-semibold text-white">Which evidence best supports that choice?</h3>
        <div className="mt-3 grid gap-2">
          <BondChoice
            selected={reason === "largest"}
            incorrect={reason === "largest"}
            onClick={() => answerReason("largest")}
          >
            Apple had more operating cash in 2024.
          </BondChoice>
          <BondChoice
            selected={reason === "cushion"}
            correct={reasonCorrect}
            onClick={() => answerReason("cushion")}
          >
            Amazon’s operating cash grew and it repaid less debt than Apple in 2025.
          </BondChoice>
        </div>
        {reason && (
          <BondFeedback correct={reasonCorrect}>
            {reasonCorrect
              ? "Amazon had $134,493m left and Apple had $100,550m. Two years show the direction of change. A full credit review would need more history, investment spending and payment schedules."
              : "Compare each company’s 2025 operating cash minus its 2025 debt repayments."}
          </BondFeedback>
        )}
      </BondPanel>
    </div>
  );
}
