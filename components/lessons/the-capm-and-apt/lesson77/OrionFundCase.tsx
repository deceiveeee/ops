"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { InlineMath, BlockMath } from "@/components/ui/Math";
import { Feedback } from "@/components/lessons/intro-course-overview/shared";
import { CalculationWorksheet } from "../shared";
import { ChoiceQuestion, evaluateConcepts, type ConceptCheck } from "./shared";
import { useLesson77State, type OrionMemo } from "@/lib/capm-lesson77-state";

const RF = 2.09;
const MRP = 12.98;

function StageTag({ n, title, locked }: { n: number; title: string; locked: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={cn(
          "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border font-sans text-[13px]",
          locked
            ? "border-white/15 text-slate-500"
            : "border-accent-cyan/50 bg-accent-cyan/10 text-accent-cyan",
        )}
      >
        {n}
      </span>
      <span className={cn("font-sans text-[12px] tracking-[0.01em]", locked ? "text-slate-500" : "text-accent-cyan")}>
        Stage {n} · {title}
      </span>
    </div>
  );
}

function StageCard({
  n,
  title,
  locked,
  children,
}: {
  n: number;
  title: string;
  locked: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border p-5 sm:p-6 transition-colors",
        locked ? "border-white/10 bg-white/[0.01] opacity-60" : "border-white/12 bg-white/[0.03]",
      )}
      aria-hidden={locked}
    >
      <StageTag n={n} title={title} locked={locked} />
      {locked ? (
        <p className="mt-3 text-[14px] text-slate-500">Complete the previous stage to unlock this evidence.</p>
      ) : (
        <div className="mt-4 space-y-4">{children}</div>
      )}
    </section>
  );
}

const MEMO_CHECKS: ConceptCheck[] = [
  {
    concept: "Market / systematic exposure (beta ≈ 1.10)",
    hint: "State that HiTec had slightly above-market systematic exposure (β ≈ 1.10).",
    keywords: ["beta", "market exposure", "systematic", "1.1", "1.10"],
  },
  {
    concept: "CAPM performance (≈ 5.72% above benchmark)",
    hint: "Note that HiTec’s average return exceeded the one-factor CAPM benchmark by about 5.72 points.",
    keywords: ["5.72", "benchmark", "outperform", "capm alpha", "exceeded"],
  },
  {
    concept: "Multifactor interpretation (size & value; alpha ≈ 4.98%)",
    hint: "Explain that size and value exposures reduced estimated alpha to about 4.98%.",
    keywords: ["size", "value", "multifactor", "factor", "4.98"],
  },
  {
    concept: "Qualified conclusion (not proof of skill)",
    hint: "Conclude cautiously: the evidence does not establish persistent manager skill.",
    keywords: ["skill", "insufficient", "not prove", "not establish", "uncertain", "inconclusive", "evidence", "not enough"],
  },
];

function MemoField({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="block font-sans text-[12px] tracking-[0.01em] text-slate-400" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        aria-label={label}
        className="mt-2 w-full rounded-xl border border-white/20 bg-ink-950/60 px-4 py-3 text-[15px] leading-[1.6] text-slate-100 placeholder:text-slate-600 focus:border-accent-cyan/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/40"
      />
    </div>
  );
}

export default function OrionFundCase() {
  const { state, setOrionStage, setOrionMemo, setOrionComplete } = useLesson77State();
  const stage = state.orionStage;
  const [draft, setDraft] = useState<OrionMemo | null>(null);
  const memo = draft ?? state.orionMemo;
  const solved = useRef(new Set<string>());
  const finishPair = (next: number, part: 1 | 2) => {
    solved.current.add(next + "-" + part);
    if (solved.current.has(next + "-1") && solved.current.has(next + "-2") && stage < next) {
      setOrionStage(next);
    }
  };
  const [memoResult, setMemoResult] = useState<{ complete: boolean; missing: ConceptCheck[] } | null>(null);

  const submitMemo = () => {
    const fields = [memo.market, memo.capm, memo.multifactor, memo.conclusion];
    const missing = MEMO_CHECKS.filter((criterion, i) => {
      const entry = fields[i].trim();
      return !entry || !evaluateConcepts(entry, [criterion]).complete;
    });
    const res = { complete: missing.length === 0, missing };
    setMemoResult(res);
    setOrionMemo(memo);
    if (res.complete) {
      setOrionComplete(true);
      setOrionStage(7);
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-accent-purple/25 bg-accent-purple/[0.05] p-5">
        <div className="font-sans text-[12px] tracking-[0.01em] text-accent-purple">
          Integrated case · The HiTec portfolio
        </div>
        <p className="mt-1 text-[15px] leading-[1.55] text-slate-200">
          Could a simple basket of technology stocks look like a talented fund manager? HiTec is a value-weighted US industry portfolio with no manager to pick stocks. Examine the 120 monthly returns from 2016 through 2025.
          <a href="https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html" className="ml-1 underline" target="_blank" rel="noreferrer">Kenneth French Data Library</a> · October 2026 release, 10 Industry Portfolios and Research Factors. We multiply monthly averages and regression intercepts by 12, and monthly volatility by the square root of 12. Use the displayed beta of 1.1015 in your calculations.
        </p>
      </div>

      <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5">
        <div className="font-sans text-[12px] tracking-[0.01em] text-slate-400">Initial information</div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            ["Mean return, annualized", "22.11%"],
            ["Annualized volatility", "19.15%"],
            ["Estimated market beta", "1.1015"],
            ["Beta standard error", "0.047"],
            ["CAPM regression R²", "82%"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-white/12 bg-white/[0.02] p-3 text-center">
              <div className="font-sans text-[12px] tracking-[0.01em] text-slate-400">{k}</div>
              <div className="mt-1 font-sans text-[16px] text-slate-100">{v}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[14px] text-slate-400">
          Historical averages, annualized. <InlineMath>{String.raw`R_f = ${RF}\%`}</InlineMath>,{" "}
          <InlineMath>{String.raw`E[R_M]-R_f = ${MRP}\%`}</InlineMath>.
        </p>
      </div>

      <StageCard n={1} title="Interpret the exposure" locked={false}>
        <ChoiceQuestion
          item={{
            id: "o1a",
            prompt: "Interpret the estimated market beta β_M = 1.10.",
            options: [
              { id: "ok", label: "HiTec had slightly greater systematic market exposure than the market portfolio during the sample" },
              { id: "vol", label: "HiTec is exactly 10% more volatile than the market" },
              { id: "mult", label: "HiTec will always move 1.10 times the market" },
            ],
            correctId: "ok",
            optionFeedback: {
              vol: "Beta is systematic exposure, not total volatility.",
              mult: "Beta is an average tendency, not an exact multiplier.",
            },
          }}
          onResolved={() => finishPair(2, 1)}
        />
        <ChoiceQuestion
          item={{
            id: "o1b",
            prompt: "Interpret SE(β̂) = 0.047.",
            options: [
              { id: "unc", label: "The beta estimate is uncertain and should not be treated as exactly 1.10" },
              { id: "exact", label: "The beta is known precisely to be 1.10" },
            ],
            correctId: "unc",
            optionFeedback: { exact: "The standard error shows imprecision; 1.10 is an estimate, not a fact." },
          }}
          onResolved={() => finishPair(2, 2)}
        />
      </StageCard>

      <StageCard n={2} title="Calculate CAPM required return" locked={stage < 2}>
        <CalculationWorksheet
          submitLabel="Check required return"
          groups={[
            {
              hint: "R_HiTec = R_f + β(E[R_M] − R_f) = 2.09% + 1.1015 × 12.98%.",
              fields: [
                { id: "ror", label: "Required return R_HiTec", answer: 16.39, tolerance: 0.05, unit: "%", hints: ["2.09% + 1.1015 × 12.98%.", "= 16.39%."], solution: "2.09% + 1.1015 × 12.98% = 16.39%." },
              ],
            },
          ]}
          interpretation="HiTec’s CAPM-required expected return is about 16.39%."
          interpretationTone="info"
          onSolved={() => setOrionStage(3)}
          onReveal={() => setOrionStage(3)}
        />
      </StageCard>

      <StageCard n={3} title="Calculate CAPM alpha" locked={stage < 3}>
        <CalculationWorksheet
          submitLabel="Check alpha"
          groups={[
            {
              hint: "α_CAPM = average return − required = 22.11% − 16.39%.",
              fields: [
                { id: "alpha", label: "CAPM alpha α_HiTec", answer: 5.72, tolerance: 0.05, unit: "%", hints: ["22.11% − 16.39%.", "= 5.72%."], solution: "22.11% − 16.39% = 5.72%." },
              ],
            },
          ]}
          interpretation="HiTec earned 5.72 points more than the one-factor CAPM benchmark per year on average."
          interpretationTone="info"
          onSolved={() => finishPair(4, 1)}
          onReveal={() => finishPair(4, 1)}
        />
        <ChoiceQuestion
          item={{
            id: "o3",
            prompt: "Select the strongest initial conclusion.",
            options: [
              { id: "bench", label: "HiTec earned 5.72 points more than the one-factor CAPM benchmark per year on average" },
              { id: "skill", label: "HiTec’s manager generated 5.72% of skill" },
            ],
            correctId: "bench",
            optionFeedback: { skill: "This is a benchmark gap, not proof of skill. Keep investigating." },
          }}
          onResolved={() => finishPair(4, 2)}
        />
      </StageCard>

      <StageCard n={4} title="Interpret regression fit" locked={stage < 4}>
        <ChoiceQuestion
          item={{
            id: "o4",
            prompt: "Interpret R² = 82%.",
            options: [
              { id: "fit", label: "The market regression explained about 82% of HiTec’s historical return variation; the rest was not explained by this one-factor model" },
              { id: "firm", label: "The remaining 18% is entirely company-specific risk" },
            ],
            correctId: "fit",
            optionFeedback: {
              firm: "Do not describe all of the remainder as company-specific. It may include omitted systematic factors, residual variation, measurement error, and changing exposures.",
            },
          }}
          onResolved={() => setOrionStage(5)}
        />
      </StageCard>

      <StageCard n={5} title="Reveal additional factors" locked={stage < 5}>
        <div className="rounded-xl border border-accent-purple/25 bg-accent-purple/[0.05] p-4">
          <div className="font-sans text-[12px] tracking-[0.01em] text-accent-purple">New evidence</div>
          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-white/12 bg-white/[0.02] p-3 text-center">
              <div className="font-sans text-[11px] text-slate-400">Size beta β_S</div>
              <div className="mt-1 font-sans text-[16px] text-slate-100">−0.12</div>
            </div>
            <div className="rounded-lg border border-white/12 bg-white/[0.02] p-3 text-center">
              <div className="font-sans text-[11px] text-slate-400">Value beta β_V</div>
              <div className="mt-1 font-sans text-[16px] text-slate-100">−0.41</div>
            </div>
            <div className="rounded-lg border border-accent-purple/30 bg-accent-purple/10 p-3 text-center">
              <div className="font-sans text-[11px] text-accent-purple">Multifactor α</div>
              <div className="mt-1 font-sans text-[16px] text-accent-purple">4.98%</div>
            </div>
          </div>
        </div>
        <ChoiceQuestion
          item={{
            id: "o5a",
            prompt: "Could part of HiTec’s CAPM alpha reflect systematic factor exposure rather than unique manager performance?",
            options: [
              { id: "yes", label: "Yes — HiTec has negative size and value loadings that the one-factor CAPM does not include" },
              { id: "no", label: "No — CAPM already captures all risk" },
            ],
            correctId: "yes",
            optionFeedback: { no: "CAPM includes only market beta. Size and value are additional systematic exposures." },
          }}
          onResolved={() => finishPair(6, 1)}
        />
        <ChoiceQuestion
          item={{
            id: "o5b",
            prompt: "Compare α_CAPM = 5.72% with α_multifactor = 4.98%. What does the change show?",
            options: [
              { id: "absorb", label: "Part of the measured CAPM alpha is associated with systematic exposures included in the broader factor model" },
              { id: "noise", label: "The change is meaningless noise" },
            ],
            correctId: "absorb",
            optionFeedback: { noise: "The drop from 5.72% to 4.98% is economically meaningful: adding size and value reduces the gap by 0.74 percentage points. Most of it remains." },
          }}
          onResolved={() => finishPair(6, 2)}
        />
      </StageCard>

      <StageCard n={6} title="Final investment memo" locked={stage < 6}>
        <p className="text-[15px] leading-[1.6] text-slate-200">
          Write a short explanation in each field. Submitting saves your draft in this browser and checks each answer for topic keywords. Review the figures and reasoning yourself.
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <MemoField id="memo-market" label="1. Market exposure" value={memo.market} onChange={(v) => { setDraft({ ...memo, market: v }); setMemoResult(null); }} placeholder="HiTec’s systematic market exposure was…" />
          <MemoField id="memo-capm" label="2. CAPM performance" value={memo.capm} onChange={(v) => { setDraft({ ...memo, capm: v }); setMemoResult(null); }} placeholder="Relative to the one-factor benchmark…" />
          <MemoField id="memo-multi" label="3. Multifactor interpretation" value={memo.multifactor} onChange={(v) => { setDraft({ ...memo, multifactor: v }); setMemoResult(null); }} placeholder="After controlling for size and value…" />
          <MemoField id="memo-conc" label="4. Final conclusion" value={memo.conclusion} onChange={(v) => { setDraft({ ...memo, conclusion: v }); setMemoResult(null); }} placeholder="On the evidence, manager skill is…" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={submitMemo}
            className="rounded-full border border-accent-cyan/50 bg-accent-cyan/15 px-6 py-2.5 text-[15px] text-accent-cyan transition-colors hover:bg-accent-cyan/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50"
          >
            Evaluate memo
          </button>
          {state.orionComplete && !draft && (
            <span className="font-sans text-[13px] text-accent-green">✓ Memo accepted — case complete</span>
          )}
        </div>
        {memoResult && !memoResult.complete && (
          <Feedback status="incorrect">
            <span className="block">Your memo is missing or thin on these concepts — revise and re-evaluate:</span>
            <span role="list" className="mt-2 block space-y-1.5">
              {memoResult.missing.map((c) => (
                <span role="listitem" key={c.concept} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-red" aria-hidden />
                  <span>
                    <strong className="text-slate-100">{c.concept}.</strong>{" "}
                    <span className="text-slate-300">{c.hint}</span>
                  </span>
                </span>
              ))}
            </span>
          </Feedback>
        )}
        {memoResult && memoResult.complete && (
          <Feedback status="correct">
            Memo accepted. All four topics are present. Compare your interpretation with the results below.
          </Feedback>
        )}
      </StageCard>

      {state.orionComplete && (
        <div className="rounded-2xl border border-accent-green/30 bg-accent-green/[0.06] p-5">
          <div className="max-w-xl">
            <BlockMath>{String.raw`\alpha_{\text{CAPM}} = 5.72\% \;\longrightarrow\; \alpha_{\text{multifactor}} = 4.98\%`}</BlockMath>
          </div>
          <p className="mt-2 text-[15px] leading-[1.6] text-slate-200">
            Adding size and value trims annualized alpha by 0.74 percentage points. A sizeable estimate remains. This is a rules-based industry portfolio. There was no manager here to reward for picking winners.
          </p>
        </div>
      )}
    </div>
  );
}
