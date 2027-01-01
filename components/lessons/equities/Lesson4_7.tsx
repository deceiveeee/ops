"use client";
import FieldCase from "../field/FieldCase";

import { LessonSummary, MasteryCheck, type MasteryQuestion } from "./shared";
import EqLayout from "./EqLayout";
import EqSourcePanel from "./EqSourcePanel";
import PVHero from "@/components/lessons/present-value-relations/PVHero";
import { useReportEqComplete } from "@/lib/eq-progress";
import AppleEquityCase from "./NorthstarCase";

const questions: MasteryQuestion[] = [
  {
    id: "q1", type: "single",
    prompt: "Which number came from Apple’s 2026 filing?",
    choices: [
      { id: "a", label: "15% return on future investments" },
      { id: "b", label: "$8.98 diluted earnings per share" },
      { id: "c", label: "60% mature payout" },
    ],
    correctId: "b", hint: "The income statement reports diluted EPS. We chose both future percentages for the exercise.",
  },
  {
    id: "q2", type: "single",
    prompt: "Why did a larger early dividend reduce value in the starting model?",
    choices: [
      { id: "a", label: "Retaining less gave up investments earning 15% against a required 10%." },
      { id: "b", label: "Every dividend reduces shareholder value." },
      { id: "c", label: "The company stopped earning money." },
    ],
    correctId: "a", hint: "Compare the return on a new dollar of investment with the required return.",
  },
  {
    id: "q3", type: "single",
    prompt: "At a required return of 10%, why did changing the later payout from 60% to 90% leave value unchanged?",
    choices: [
      { id: "a", label: "Earnings stopped growing." },
      { id: "b", label: "Dividend timing always has no effect." },
      { id: "c", label: "New investments earned exactly the required 10%." },
    ],
    correctId: "c", hint: "With these assumptions a retained dollar has the same present value as a dollar distributed today.",
  },
  {
    id: "q4", type: "single",
    prompt: "When would $8.98 divided by 10% give a misleading no-growth baseline?",
    choices: [
      { id: "a", label: "When $8.98 contains a temporary boost to earnings." },
      { id: "b", label: "When the arithmetic is performed in dollars." },
      { id: "c", label: "When the share has a ticker." },
    ],
    correctId: "a", hint: "The PVGO shortcut needs an earnings level sustainable without new growth investment.",
  },
  {
    id: "q5", type: "single",
    prompt: "What major cash outflow did the simplified forecast set to zero?",
    choices: [
      { id: "a", label: "All dividends" },
      { id: "b", label: "Share repurchases" },
      { id: "c", label: "All spending on equipment" },
    ],
    correctId: "b", hint: "The fixed-share model reinvests all earnings left after dividends. Apple spent $86,390 million buying shares in fiscal 2026.",
  },
  {
    id: "q6", type: "single",
    prompt: "What happens as the required return approaches perpetual growth from above, holding the next dividend fixed?",
    choices: [
      { id: "a", label: "The value settles at the next dividend." },
      { id: "b", label: "The formula becomes more reliable." },
      { id: "c", label: "The denominator shrinks and the estimate becomes very sensitive." },
    ],
    correctId: "c", hint: "Terminal value divides the next dividend by the difference between the required return and long-run growth.",
  },
];

export default function Lesson4_7() {
  const report = useReportEqComplete("equity-valuation-case-lab");
  return (
    <EqLayout>
      <PVHero
        index="4.7"
        eyebrow="Lesson 4.7 · Equities"
        heading="Equity Valuation Case Lab"
        subheading="Apple earned $8.98 per diluted share and declared $1.06 in dividends per share in fiscal 2026. What does a dividend model miss when a company buys back so much stock?"
        primaryLabel="Read the numbers"
      />
      <FieldCase name="buybacks" />
      <AppleEquityCase />
      <div className="mt-12">
        <MasteryCheck title="Lesson 4.7 mastery check" passCount={4} onComplete={report}
          continueLabel="Continue to Risk and Return" continueHref="/lessons/risk-return-what-they-mean" questions={questions} />
      </div>
      <div className="mt-8">
        <LessonSummary points={[
          "Start with a dated financial statement and identify each forward-looking assumption.",
          "Reinvestment adds value when new capital earns more than the required return.",
          "Terminal value depends on the next dividend and a sustainable growth rate below the required return.",
          "Apple’s buybacks show why the assumed use of retained cash deserves scrutiny.",
        ]} continueLabel="Continue to Risk and Return" continueHref="/lessons/risk-return-what-they-mean"
          backLabel="Back to PVGO and P/E" backHref="/lessons/equity-growth-opportunities-pvgo-pe" />
      </div>
      <div className="mt-8">
        <EqSourcePanel sources={[
          "Apple Inc., 2026 Form 10-K, Item 8. Statements of operations, shareholders’ equity and cash flows. Link in step 1.",
          "Investing Studio built the forecast for this exercise. The result is a scenario, separate from Apple guidance or an observed market price.",
          "MIT OpenCourseWare, Finance Theory I, Fall 2008, Andrew W. Lo, Lecture 7, Equities.",
        ]} />
      </div>
    </EqLayout>
  );
}
