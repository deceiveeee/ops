"use client";

import {
  Reveal,
  SectionHeading,
  Panel,
  DefinitionCard,
  FormulaExplainer,
  InlineMath,
  Feedback,
  InteractiveFrame,
  TryItTag,
  MasteryCheck,
  type MasteryQuestion,
  LessonSummary,
} from "./shared";
import EqLayout from "./EqLayout";
import EqSourcePanel from "./EqSourcePanel";
import ExpandableQA from "./ExpandableQA";
import PVHero from "@/components/lessons/present-value-relations/PVHero";
import { useReportEqComplete } from "@/lib/eq-progress";
import { useState } from "react";
import PVGODecompositionLab from "./PVGODecompositionLab";

const LEARNING_OBJECTIVES = [
  "Define the no-growth value of a stock as EPS₁ / r.",
  "Decompose P₀ into EPS₁/r + PVGO.",
  "Determine the sign of PVGO from the ROE on new investment vs r.",
  "Derive P/E = 1/r + PVGO/EPS₁.",
  "Explain why safer companies tend to have higher P/E, all else equal.",
  "Explain why profitable growth can offset higher risk in P/E.",
  "Recognize that high or low P/E alone does not signal over- or undervaluation.",
];

const SUMMARY_POINTS = [
  "No-growth value = EPS₁/r — the value of existing operations paying out all earnings.",
  "PVGO = P₀ − EPS₁/r — the value of future growth opportunities.",
  "PVGO is positive when ROE on new investment exceeds r, zero when equal, negative when below.",
  "P/E = 1/r + PVGO/EPS₁ — decomposes into risk and growth components.",
  "Safer companies tend to have higher P/E, all else equal.",
  "Profitable growth can offset higher risk in P/E.",
  "High or low P/E alone does not indicate over- or undervaluation.",
  "Equity is residual. Its value reflects both existing assets and future opportunities.",
];

const QUESTIONS: MasteryQuestion[] = [
  {
    id: "q1",
    type: "single",
    prompt: "EPS₁ = $13.64, r = 10%. No-growth value?",
    choices: [
      { id: "a", label: "$136.40" },
      { id: "b", label: "$204.60" },
      { id: "c", label: "$13.64" },
    ],
    correctId: "a",
    hint: "EPS₁/r = 13.64 / 0.10 ≈ $136.40.",
  },
  {
    id: "q2",
    type: "single",
    prompt: "P₀ = $204.60, no-growth value = $136.40. PVGO?",
    choices: [
      { id: "a", label: "$68.20" },
      { id: "b", label: "$204.60" },
      { id: "c", label: "$136.40" },
    ],
    correctId: "a",
    hint: "PVGO = P₀ − EPS₁/r = 204.60 − 136.40 = $68.20.",
  },
  {
    id: "q3",
    type: "single",
    prompt: "If ROE_new < r, PVGO is:",
    choices: [
      { id: "neg", label: "Negative" },
      { id: "zero", label: "Zero" },
      { id: "pos", label: "Positive" },
    ],
    correctId: "neg",
    hint: "When reinvestment earns below its cost, growth destroys value, so PVGO < 0.",
  },
  {
    id: "q4",
    type: "single",
    prompt: "P₀ = $204.60, EPS₁ = $13.64. Forward P/E?",
    choices: [
      { id: "fifteen", label: "15.0×" },
      { id: "ten", label: "10×" },
      { id: "five", label: "5×" },
    ],
    correctId: "fifteen",
    hint: "P/E = P₀ / EPS₁ = 204.60 / 13.64 ≈ 15.0×.",
  },
  {
    id: "q5",
    type: "single",
    prompt: "All else equal, a safer company (lower r) tends to have:",
    choices: [
      { id: "higher", label: "Higher P/E" },
      { id: "lower", label: "Lower P/E" },
      { id: "same", label: "Same P/E" },
    ],
    correctId: "higher",
    hint: "Lower r raises the no-growth component 1/r, which raises P/E.",
  },
  {
    id: "q6",
    type: "single",
    prompt: "P/E decomposition: P/E = ?",
    choices: [
      { id: "decomp", label: "1/r + PVGO/EPS₁" },
      { id: "mul", label: "EPS₁ × r" },
      { id: "sq", label: "P₀ × EPS₁" },
    ],
    correctId: "decomp",
    hint: "Divide P₀ = EPS₁/r + PVGO by EPS₁ to get P/E = 1/r + PVGO/EPS₁.",
  },
];

export default function Lesson4_6() {
  const report = useReportEqComplete("equity-growth-opportunities-pvgo-pe");

  return (
    <EqLayout>
      {/* =================================================================== */}
      {/* HERO                                                                */}
      {/* =================================================================== */}
      <PVHero
        index="4.6"
        eyebrow="Lesson 4.6 · Module 4"
        heading="Growth Opportunities, PVGO, and P/E"
        subheading="Stock value reflects both existing earnings and future investment opportunities. Decompose P₀ = EPS₁/r + PVGO, and connect it to P/E."
        bullets={[
          "No-growth value = EPS₁/r",
          "PVGO = P₀ − EPS₁/r",
          "P/E = 1/r + PVGO/EPS₁",
          "Safer earnings and profitable growth both raise P/E",
        ]}
        primaryLabel="Start"
      />

      {/* =================================================================== */}
      {/* LEARNING OBJECTIVES                                                 */}
      {/* =================================================================== */}
      <Reveal className="mt-8">
        <div className="glass-panel p-6 sm:p-7">
          <div className="ops-eyebrow text-[11px] text-slate-400">
            Learning objectives
          </div>
          <p className="ops-body mt-3 text-[15px] text-slate-300">
            By the end of this lesson, you should be able to:
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {LEARNING_OBJECTIVES.map((o, i) => (
              <li key={o} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 min-w-6 flex-shrink-0 items-center justify-center rounded-md border border-accent-cyan/40 bg-accent-cyan/10 px-1.5 font-sans text-[12px] text-accent-cyan">
                  {i + 1}
                </span>
                <span className="ops-body text-[15px] leading-7 text-slate-200">
                  {o}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* =================================================================== */}
      {/* PRIOR-LESSON BRIDGE                                                 */}
      {/* =================================================================== */}
      <Reveal className="mt-8">
        <Panel>
          <div className="ops-caption text-[11px] text-accent-green">
            From Lesson 4.5
          </div>
          <p className="ops-body mt-2 text-[16px] text-slate-200">
            Lesson 4.5 showed where growth comes from:{" "}
            <InlineMath>{String.raw`g = b \times ROE`}</InlineMath>. But that
            leaves a deeper question. If a firm can grow its earnings, does that
            growth automatically make shareholders better off? We saw the answer
            is <em>no</em> — growth only creates value when the return on new
            investment exceeds the cost of equity. This lesson makes that
            intuition precise by decomposing a stock&apos;s value into the part
            that comes from existing assets and the part that comes from future
            growth opportunities, and then connects the result to the P/E ratio.
          </p>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 1 — No-growth value                                         */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.1"
          eyebrow="Section 1"
          title="The no-growth value"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            Microsoft’s <a className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" href="https://www.microsoft.com/investor/reports/ar25/index.html">FY 2025 income statement ↗</a> reports diluted earnings per share of $13.64. Use that figure as the starting estimate for next year. If Microsoft paid that amount every year with no growth, what would the payments be worth at a 10% required return? These are our assumptions for the exercise.
          </p>
        </Panel>
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="No-growth value"
          tone="cyan"
          formula={String.raw`P_0^{no\text{-}growth} = \frac{EPS_1}{r}`}
          meaning="If all earnings are paid out and nothing is reinvested, the stock is worth next year's earnings capitalized at the cost of equity."
          substitution={String.raw`EPS_1 = \$13.64,\; r = 10\% \;\Rightarrow\; P_0 = \frac{13.64}{0.10} \approx \$136.40`}
          result="P₀ ≈ $136.40"
          interpretation="The business keeps operating. With no investment in expansion, the model pays out all earnings every year."
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 2 — Microsoft earnings model */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.2"
          eyebrow="Section 2"
          title="What if Microsoft reinvested a quarter of earnings?"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            Keep the same $13.64 estimate and 10% required return. This time assume each dollar invested earns 20% annually. Set aside 25% for new investment and pay out the remaining 75%. That gives a dividend of $10.23 per share and annual growth of 25% × 20% = 5%. These rates are inputs you can test below.
          </p>
        </Panel>
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="Microsoft earnings model · Gordon value"
          tone="green"
          formula={String.raw`P_0 = \frac{D_1}{r - g} = \frac{10.23}{0.10 - 0.05}`}
          substitution={String.raw`P_0 = \frac{10.23}{0.05} = \$204.60`}
          result="P₀ = $204.60"
          interpretation="Our model gives $204.60 per share. Subtracting $136.40 leaves $68.20 for growth opportunities. This amount depends on our return assumptions."
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 3 — Decomposition                                           */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.3"
          eyebrow="Section 3"
          title="Decomposing P₀ = EPS₁/r + PVGO"
        />
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="Value decomposition"
          tone="purple"
          formula={String.raw`P_0 = \frac{EPS_1}{r} + PVGO`}
          meaning="Stock value = value of existing assets (no-growth) + present value of growth opportunities."
          variables={[
            {
              symbol: String.raw`EPS_1/r`,
              description:
                "value of current operations if all earnings were paid out",
            },
            {
              symbol: String.raw`PVGO`,
              description:
                "present value of all future value-creating investments",
            },
          ]}
          interpretation="The first term is what the firm is worth just for the business it already has. PVGO is the extra value the market pays because it expects the firm to find profitable new investments."
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 4 — First investment NPV                                    */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.4"
          eyebrow="Section 4"
          title="NPV of the first new investment"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            Focus on year one. How much value comes from the first $3.41 per share held back for new investment?
          </p>
        </Panel>
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="First project NPV"
          tone="green"
          formula={String.raw`NPV_1 = -\text{Investment} + \frac{ROE_{new} \times \text{Investment}}{r}`}
          meaning="Retain b × EPS₁ as capital. It earns ROE_new per year forever. The NPV is the present value of that perpetuity minus the capital invested."
          substitution={String.raw`I_1 = 0.25 \times 13.64 = \$3.41,\quad PV = \frac{0.20 \times 3.41}{0.10} = \$6.82`}
          result="NPV₁ = −3.41 + 6.82 = $3.41"
          interpretation="The new investment costs $3.41 per share and creates an income stream worth $6.82 at the end of year one. Subtracting the cost gives $3.41 of added value at that date."
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 5 — Total PVGO                                              */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.5"
          eyebrow="Section 5"
          title="From one project to total PVGO"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            The model assumes the company can keep finding projects with the same return. As earnings grow, the value created by each year’s investment grows 5% too.
          </p>
        </Panel>
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="Total PVGO"
          tone="green"
          formula={String.raw`PVGO = \frac{NPV_1}{r - g}`}
          meaning="The present values of all future investment NPVs, which themselves grow at g, form a growing perpetuity starting at NPV₁."
          substitution={String.raw`PVGO = \frac{3.41}{0.10 - 0.05} = \frac{3.41}{0.05} \approx \$68.20`}
          result="PVGO ≈ $68.20"
          interpretation="Total PVGO is far larger than the first project's $3.41 because the firm keeps finding new, profitable opportunities year after year. This is why growth companies can trade well above their no-growth value."
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 6 — Three PVGO cases                                        */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.6"
          eyebrow="Section 6"
          title="Three PVGO cases"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-accent-green/30 bg-accent-green/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-green">
                ROE_new &gt; r
              </div>
              <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
                <InlineMath>{String.raw`PVGO > 0`}</InlineMath>. New investment
                earns above its cost. Growth creates value.
              </p>
            </div>
            <div className="rounded-xl border border-accent-amber/30 bg-accent-amber/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-amber">
                ROE_new = r
              </div>
              <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
                <InlineMath>{String.raw`PVGO = 0`}</InlineMath>. Investment
                earns exactly its cost. NPV-neutral.
              </p>
            </div>
            <div className="rounded-xl border border-accent-red/30 bg-accent-red/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-red">
                ROE_new &lt; r
              </div>
              <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
                <InlineMath>{String.raw`PVGO < 0`}</InlineMath>. Investment
                earns below its cost. Growth destroys value.
              </p>
            </div>
          </div>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 7 — Negative PVGO example                                   */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.7"
          eyebrow="Section 7"
          title="Negative PVGO: growth that destroys value"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            Hold earnings at $13.64 and the required return at 10%. Now test a less productive expansion. Double retention to 50% and reduce the return on new investment to 6%.
          </p>
        </Panel>
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="Value-destroying growth"
          tone="red"
          formula={String.raw`P_0 = \frac{D_1}{r - g},\quad g = b \times ROE_{new} = 0.50 \times 0.06 = 3\%`}
          meaning="Paying out half of $13.64 leaves $6.82 per share for dividends."
          substitution={String.raw`P_0 = \frac{6.82}{0.10 - 0.03} = \frac{6.82}{0.07} \approx \$97.43`}
          result="PVGO = 97.43 − 136.40 = −$38.97"
          interpretation="Earnings grow by 3%, yet reinvestment costs shareholders $38.97 per share in this model. Check the 6% return on new investment against the 10% return investors require."
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 8 — Growth stock definition                                 */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.8"
          eyebrow="Section 8"
          title="What really makes a 'growth stock'"
        />
      </Reveal>
      <Reveal className="mt-5">
        <DefinitionCard term="A growth stock has PVGO > 0">
          <p>
            A growth stock is <strong className="text-white">not</strong>{" "}
            defined by fast revenue or EPS growth. It is defined by having{" "}
            <InlineMath>{String.raw`PVGO > 0`}</InlineMath> — future investment
            opportunities whose returns exceed the cost of capital. A slow,
            boring company with one great new project can have positive PVGO. A
            flashy, fast-growing company that reinvests below its cost can have{" "}
            <em>negative</em> PVGO. The label &quot;growth&quot; belongs to the
            value created, not to the growth rate.
          </p>
        </DefinitionCard>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 9 — P/E definition                                          */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading index="6.9" eyebrow="Section 9" title="Defining P/E" />
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="Forward P/E"
          tone="cyan"
          formula={String.raw`P/E = \frac{P_0}{EPS_1}`}
          meaning="The price-earnings ratio using next year's expected earnings (the forward P/E)."
        />
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="P/E decomposition"
          tone="purple"
          formula={String.raw`P/E = \frac{1}{r} + \frac{PVGO}{EPS_1}`}
          meaning="Divide P₀ = EPS₁/r + PVGO by EPS₁ to split P/E into a risk component and a growth component."
          variables={[
            {
              symbol: String.raw`1/r`,
              description:
                "the P/E a no-growth firm would have — purely a function of risk",
            },
            {
              symbol: String.raw`PVGO/EPS_1`,
              description:
                "extra multiple the market pays for growth opportunities",
            },
          ]}
          interpretation="The P/E is not one number with one cause. It is a baseline that reflects risk (1/r) plus a premium that reflects profitable growth (PVGO/EPS₁)."
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 10 — No-growth P/E                                          */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.10"
          eyebrow="Section 10"
          title="The no-growth P/E = 1/r"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            If <InlineMath>{String.raw`PVGO = 0`}</InlineMath>, the growth
            component vanishes and{" "}
            <InlineMath>{String.raw`P/E = 1/r`}</InlineMath>. The multiple then
            depends <em>only</em> on the cost of equity. Lower risk means a
            higher baseline multiple.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[360px] border-collapse text-left">
              <thead>
                <tr className="text-[12px] text-slate-400">
                  <th className="border-b border-white/15 px-4 py-2 font-sans font-normal">
                    r
                  </th>
                  <th className="border-b border-white/15 px-4 py-2 font-sans font-normal">
                    1/r (no-growth P/E)
                  </th>
                </tr>
              </thead>
              <tbody className="font-sans text-[15px] text-slate-200">
                <tr className="odd:bg-white/[0.015]">
                  <td className="px-4 py-1.5">8%</td>
                  <td className="px-4 py-1.5 text-slate-100">12.5×</td>
                </tr>
                <tr className="odd:bg-white/[0.015]">
                  <td className="px-4 py-1.5">10%</td>
                  <td className="px-4 py-1.5 text-slate-100">10×</td>
                </tr>
                <tr className="odd:bg-white/[0.015]">
                  <td className="px-4 py-1.5">15%</td>
                  <td className="px-4 py-1.5 text-slate-100">6.67×</td>
                </tr>
                <tr className="odd:bg-white/[0.015]">
                  <td className="px-4 py-1.5">20%</td>
                  <td className="px-4 py-1.5 text-slate-100">5×</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 11 — Risk clarification                                     */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.11"
          eyebrow="Section 11"
          title="Risk and P/E"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            Higher risk means a higher <InlineMath>{String.raw`r`}</InlineMath>,
            which lowers <InlineMath>{String.raw`1/r`}</InlineMath> and
            therefore lowers P/E, all else equal. Lower risk means a lower{" "}
            <InlineMath>{String.raw`r`}</InlineMath>, a higher{" "}
            <InlineMath>{String.raw`1/r`}</InlineMath>, and a higher P/E. In
            other words,{" "}
            <strong className="text-white">
              safer companies deserve higher P/E multiples
            </strong>
            , holding growth constant.
          </p>
          <div className="mt-4 rounded-lg border border-accent-amber/30 bg-accent-amber/[0.05] p-4">
            <div className="ops-caption text-[11px] text-accent-amber">
              A caveat
            </div>
            <p className="ops-body mt-1.5 text-[15px] text-slate-200">
              This is an all-else-equal statement. It does{" "}
              <strong className="text-white">not</strong> mean every safe
              company has a higher P/E than every risky one — growth
              opportunities (PVGO) vary too. It means: for the same growth, the
              safer firm commands a higher multiple.
            </p>
          </div>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 12 — Risk vs growth                                         */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.12"
          eyebrow="Section 12"
          title="When a riskier company has the higher P/E"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            Use the same Microsoft earnings base twice. With no growth and an 8% required return, the multiple is 1 ÷ 0.08 = 12.5×. Raise the required return to 10% and restore the 5% growth model from earlier. The multiple becomes 15×. In this example the growth premium more than covers the higher required return.
          </p>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 13 — Gordon P/E                                             */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.13"
          eyebrow="Section 13"
          title="P/E under the Gordon model"
        />
      </Reveal>
      <Reveal className="mt-5">
        <FormulaExplainer
          label="Gordon P/E"
          tone="cyan"
          formula={String.raw`P/E = \frac{1-b}{r - b\,ROE}`}
          meaning="Substitute D₁ = (1−b)·EPS and g = b·ROE into P₀ = D₁/(r−g), then divide by EPS₁."
          interpretation="P/E depends on retention, ROE, and r together. The same ROE can produce very different multiples depending on how much is retained and what the cost of equity is."
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 14 — Microsoft model P/E */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.14"
          eyebrow="Section 14"
          title="Where the 15× multiple comes from"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            In our Microsoft scenario, $204.60 divided by $13.64 of expected earnings gives a forward P/E of 15×. How much comes from reinvestment?
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-accent-cyan/30 bg-accent-cyan/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-cyan">
                Risk component 1/r
              </div>
              <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
                <InlineMath>{String.raw`1/0.10 = 10\times`}</InlineMath>. The
                multiple the model would have with no growth.
              </p>
            </div>
            <div className="rounded-xl border border-accent-green/30 bg-accent-green/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-green">
                Growth component PVGO/EPS₁
              </div>
              <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
                <InlineMath>{String.raw`68.20/13.64 = 5\times`}</InlineMath>
                . The extra multiple from profitable growth.
              </p>
            </div>
            <div className="rounded-xl border border-accent-purple/30 bg-accent-purple/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-purple">
                Total
              </div>
              <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
                <InlineMath>{String.raw`10 + 5 = 15\times`}</InlineMath>
                . Risk plus growth equals the modeled P/E.
              </p>
            </div>
          </div>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 15 — Interpretation                                         */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.15"
          eyebrow="Section 15"
          title="What high and low P/E really mean"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-accent-green/30 bg-accent-green/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-green">
                A high P/E may mean
              </div>
              <ul className="mt-2 space-y-2">
                {[
                  "Lower risk (higher 1/r)",
                  "Durable, high-quality earnings",
                  "Strong, profitable growth opportunities (large PVGO)",
                  "Temporarily depressed earnings",
                  "Market optimism about the future",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-green"
                      aria-hidden
                    />
                    <span className="ops-body text-[15px] leading-7 text-slate-200">
                      {x}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-accent-red/30 bg-accent-red/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-red">
                A low P/E may mean
              </div>
              <ul className="mt-2 space-y-2">
                {[
                  "Higher risk (lower 1/r)",
                  "Declining or cyclical business",
                  "Weak or no growth opportunities (negative PVGO)",
                  "Temporarily inflated earnings",
                  "Market pessimism",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-red"
                      aria-hidden
                    />
                    <span className="ops-body text-[15px] leading-7 text-slate-200">
                      {x}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-4 rounded-lg border border-accent-amber/30 bg-accent-amber/[0.05] p-4">
            <div className="ops-caption text-[11px] text-accent-amber">
              Key takeaway
            </div>
            <p className="ops-body mt-1.5 text-[15px] text-slate-200">
              High P/E does <strong className="text-white">not</strong> mean
              overvalued, and low P/E does{" "}
              <strong className="text-white">not</strong> mean undervalued. A
              multiple only means something once you know what drives it: risk,
              growth, or a temporary earnings distortion.
            </p>
          </div>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 16 — Forward vs trailing                                    */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.16"
          eyebrow="Section 16"
          title="Forward vs trailing P/E"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-accent-cyan/30 bg-accent-cyan/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-cyan">
                Trailing P/E
              </div>
              <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
                Price divided by the <em>most recent actual</em> (trailing)
                earnings. Backward-looking.
              </p>
            </div>
            <div className="rounded-xl border border-accent-green/30 bg-accent-green/[0.05] p-4">
              <div className="ops-caption text-[11px] text-accent-green">
                Forward P/E
              </div>
              <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
                Price divided by <em>expected</em> next-year earnings EPS₁. This
                is the version our model uses.
              </p>
            </div>
          </div>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 17 — Normalized earnings                                    */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.17"
          eyebrow="Section 17"
          title="Normalized earnings and P/E distortions"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            Microsoft’s FY 2025 report gives diluted EPS of $9.68, $11.80 and $13.64 for 2023 through 2025. Hold our model price at $204.60. How much does the P/E change if we smooth the last three years of earnings?
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr className="text-[12px] text-slate-400">
                  <th className="border-b border-white/15 px-4 py-2 font-sans font-normal">
                    Measure
                  </th>
                  <th className="border-b border-white/15 px-4 py-2 font-sans font-normal">
                    EPS
                  </th>
                  <th className="border-b border-white/15 px-4 py-2 font-sans font-normal">
                    P/E
                  </th>
                </tr>
              </thead>
              <tbody className="font-sans text-[15px] text-slate-200">
                <tr className="odd:bg-white/[0.015]">
                  <td className="px-4 py-1.5">FY 2025</td>
                  <td className="px-4 py-1.5">$13.64</td>
                  <td className="px-4 py-1.5 text-accent-red">15.0×</td>
                </tr>
                <tr className="odd:bg-white/[0.015]">
                  <td className="px-4 py-1.5">Three-year average</td>
                  <td className="px-4 py-1.5">$11.71</td>
                  <td className="px-4 py-1.5 text-accent-green">17.5×</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-lg border border-accent-red/30 bg-accent-red/[0.05] p-4">
            <div className="ops-caption text-[11px] text-accent-red">
              Distortion warning
            </div>
            <p className="ops-body mt-1.5 text-[15px] text-slate-200">
              The price stayed the same. Using a lower average raised the multiple. Before calling that average “normal,” check whether the business changed enough to make earlier earnings a poor guide.
            </p>
          </div>
        </Panel>
      </Reveal>

      {/* =================================================================== */}
      {/* SECTION 18 — Module 4 synthesis                                     */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.18"
          eyebrow="Synthesis"
          title="Putting Module 4 together"
        />
      </Reveal>
      <Reveal className="mt-5">
        <Panel>
          <p className="ops-body text-[16px] text-slate-200">
            Module 4 has built a single chain of reasoning, link by link:
          </p>
          <div className="mt-4 overflow-x-auto">
            <div className="flex min-w-[640px] flex-wrap items-center gap-2 font-sans text-[12px]">
              <span className="rounded-md border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-1.5 text-accent-cyan">
                Equity ownership
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-1.5 text-accent-cyan">
                Distributions
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-1.5 text-accent-cyan">
                DDM
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-green/40 bg-accent-green/10 px-3 py-1.5 text-accent-green">
                Gordon
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-green/40 bg-accent-green/10 px-3 py-1.5 text-accent-green">
                Multi-stage
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-amber/40 bg-accent-amber/10 px-3 py-1.5 text-accent-amber">
                Earnings/retention
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-amber/40 bg-accent-amber/10 px-3 py-1.5 text-accent-amber">
                g = b·ROE
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-purple/40 bg-accent-purple/10 px-3 py-1.5 text-accent-purple">
                ROE vs r
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-purple/40 bg-accent-purple/10 px-3 py-1.5 text-accent-purple">
                PVGO
              </span>
              <span className="text-slate-500" aria-hidden>
                →
              </span>
              <span className="rounded-md border border-accent-purple/40 bg-accent-purple/10 px-3 py-1.5 text-accent-purple">
                P/E
              </span>
            </div>
          </div>
          <div className="mt-5 rounded-lg border border-accent-cyan/30 bg-accent-cyan/[0.05] p-4">
            <div className="ops-caption text-[11px] text-accent-cyan">
              The big picture
            </div>
            <p className="ops-body mt-1.5 text-[15px] text-slate-200">
              Fixed income is risk-specified: cash flows, timing, and priority
              are written into the contract.{" "}
              <strong className="text-white">Equity is residual.</strong> Its
              value reflects both the existing assets — whose earnings are
              capitalized at <InlineMath>{String.raw`r`}</InlineMath> — and the
              future opportunities — captured by PVGO. Everything in this module
              is a tool for quantifying that residual claim.
            </p>
          </div>
        </Panel>
      </Reveal>
      <Reveal className="mt-6">
        <PVGODecompositionLab />
      </Reveal>

      {/* =================================================================== */}
      {/* INLINE CONCEPT CHECK                                                */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.19"
          eyebrow="Concept check"
          title="Decompose a P/E"
        />
      </Reveal>
      <Reveal className="mt-6">
        <ConceptCheck />
      </Reveal>

      {/* =================================================================== */}
      {/* EXPANDABLE Q&A                                                      */}
      {/* =================================================================== */}
      <Reveal className="mt-12">
        <SectionHeading
          index="6.20"
          eyebrow="Common questions"
          title="PVGO, P/E, and what multiples mean"
        />
      </Reveal>
      <Reveal className="mt-6">
        <div className="space-y-3">
          <ExpandableQA question="Why can a safer company have a higher P/E?">
            <p>
              Because a safer company has a lower cost of equity{" "}
              <InlineMath>{String.raw`r`}</InlineMath>, which raises the
              no-growth component <InlineMath>{String.raw`1/r`}</InlineMath>.
              Holding growth constant, that lifts the whole P/E. Safer earnings
              deserve a higher multiple.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Can a risky company have a high P/E?">
            <p>
              Yes. A riskier firm has a lower{" "}
              <InlineMath>{String.raw`1/r`}</InlineMath>, but if its growth
              opportunities are large and profitable enough, the growth
              component <InlineMath>{String.raw`PVGO/EPS_1`}</InlineMath> can
              more than compensate. Profitable growth can offset higher risk.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Does fast EPS growth prove PVGO > 0?">
            <p>
              No. Earnings can grow even when reinvestment earns below the cost
              of equity — that growth destroys value and gives{" "}
              <InlineMath>{String.raw`PVGO < 0`}</InlineMath>. What matters is
              not the speed of growth but whether the return on new investment
              exceeds <InlineMath>{String.raw`r`}</InlineMath>.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Is retained investment itself value creation?">
            <p>
              No. Retaining a dollar simply keeps capital that shareholders
              already owned inside the firm. Value is created only by the NPV of
              what that capital earns above its cost. The investment is the
              input; the NPV is the value added.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Is PVGO on the balance sheet?">
            <p>
              No. PVGO is computed from the market price:{" "}
              <InlineMath>{String.raw`PVGO = P_0 - EPS_1/r`}</InlineMath>. It is
              the market&apos;s expectation of the value of future investments,
              not an accounting figure. The balance sheet records historical
              cost, not expected growth value.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Is all market value above book value PVGO?">
            <p>
              Not exactly. Book value is an accounting construct based on
              historical cost and accounting rules, which can differ greatly
              from economic value. The gap between market and book reflects many
              things — undervalued assets, brand, intangibles, and growth
              opportunities. PVGO is the specific portion attributable to future
              investment opportunities, derived from the price/earnings
              decomposition.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Why can PVGO change rapidly?">
            <p>
              Because it depends on <em>expectations</em> about future
              opportunities, not on past results. A new product, a regulatory
              change, a competitive threat, or a shift in technology can revise
              those expectations overnight. PVGO — and therefore the stock price
              — can move sharply even when current earnings have not changed.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Does high P/E mean overpriced?">
            <p>
              Not necessarily. A high P/E can reflect low risk, durable
              earnings, strong profitable growth, or simply temporarily
              depressed earnings. It is overvalued only if the price exceeds the
              justified decomposition{" "}
              <InlineMath>{String.raw`1/r + PVGO/EPS_1`}</InlineMath> with
              realistic assumptions.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Does low P/E mean cheap?">
            <p>
              Not necessarily. A low P/E can reflect high risk, a declining
              business, value-destroying reinvestment (negative PVGO), or
              temporarily inflated earnings. It is cheap only if the low
              multiple understates the firm&apos;s true growth and risk profile.
            </p>
          </ExpandableQA>
          <ExpandableQA question="Why use forward rather than trailing P/E?">
            <p>
              Because trailing earnings can be distorted by temporary shocks — a
              one-time charge, a cyclical peak or trough, an accounting
              write-down. Forward earnings (EPS₁) better reflect the firm&apos;s
              ongoing earning power, which is what the model values. When
              trailing earnings are not normal, trailing P/E is misleading.
            </p>
          </ExpandableQA>
        </div>
      </Reveal>

      {/* =================================================================== */}
      {/* MASTERY CHECK                                                       */}
      {/* =================================================================== */}
      <Reveal className="mt-16">
        <SectionHeading
          index="06"
          eyebrow="Mastery"
          title="Summary and mastery check"
        />
      </Reveal>
      <Reveal className="mt-6">
        <MasteryCheck
          title="Lesson 4.6 mastery check"
          passCount={4}
          onComplete={() => report()}
          continueLabel="Continue to Equity Valuation Case Lab"
          continueHref="/lessons/equity-valuation-case-lab"
          questions={QUESTIONS}
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SUMMARY                                                             */}
      {/* =================================================================== */}
      <Reveal className="mt-8">
        <LessonSummary
          points={SUMMARY_POINTS}
          continueLabel="Continue to Equity Valuation Case Lab"
          continueHref="/lessons/equity-valuation-case-lab"
          replayLabel="Replay this lesson"
        />
      </Reveal>

      {/* =================================================================== */}
      {/* SOURCES AND NOTES                                                   */}
      {/* =================================================================== */}
      <Reveal className="mt-8">
        <EqSourcePanel />
      </Reveal>
    </EqLayout>
  );
}

function ConceptCheck() {
  const [revealed, setRevealed] = useState(false);

  return (
    <InteractiveFrame>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <TryItTag />
          <span className="ops-caption text-[11px] text-slate-400">
            Worked check
          </span>
        </div>
      </div>

      <h4 className="ops-interactive-title mt-4 text-lg text-white">
        Microsoft model · EPS₁ = $13.64, r = 12%, model price = $204.60
      </h4>
      <p className="ops-body mt-2 text-[15px] leading-7 text-slate-200">
        Find the no-growth value, PVGO, the forward P/E, and decompose the P/E.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="rounded-full border border-accent-cyan/50 bg-accent-cyan/15 px-4 py-2 text-[14px] text-accent-cyan transition-colors hover:bg-accent-cyan/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50"
        >
          Reveal step by step
        </button>
      </div>
      {revealed && (
        <div className="mt-4 space-y-3">
          <Feedback status="info">
            <strong className="text-slate-100">No-growth value.</strong>{" "}
            <InlineMath>{String.raw`EPS_1/r = 13.64/0.12 \approx \$113.67`}</InlineMath>. This
            is what the firm would be worth paying out all earnings.
          </Feedback>
          <Feedback status="info">
            <strong className="text-slate-100">PVGO.</strong>{" "}
            <InlineMath>{String.raw`PVGO = P_0 - EPS_1/r = 204.60 - 113.67 = \$90.93`}</InlineMath>
            . This model assigns $90.93 to future growth opportunities.
          </Feedback>
          <Feedback status="info">
            <strong className="text-slate-100">Forward P/E.</strong>{" "}
            <InlineMath>{String.raw`P/E = 204.60/13.64 = 15\times`}</InlineMath>
            .
          </Feedback>
          <Feedback status="correct">
            <strong className="text-slate-100">Decomposition.</strong> No-growth
            component{" "}
            <InlineMath>{String.raw`1/r = 1/0.12 \approx 8.33\times`}</InlineMath>.
            Growth component{" "}
            <InlineMath>{String.raw`PVGO/EPS_1 = 90.93/13.64 \approx 6.67\times`}</InlineMath>
            . Check:{" "}
            <InlineMath>{String.raw`8.33 + 6.67 = 15\times`}</InlineMath>
            . The multiple splits into a risk piece and a growth piece.
          </Feedback>
        </div>
      )}
    </InteractiveFrame>
  );
}
