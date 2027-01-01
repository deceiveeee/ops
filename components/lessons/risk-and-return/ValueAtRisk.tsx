"use client";

import { useState } from "react";
import { Feedback, InteractiveFrame, TryItTag } from "./shared";

// Ranks 95–100 of 100 equally likely outcomes, ordered best to worst.
const losses = [200, 240, 300, 360, 450, 900];
const worst = losses[losses.length - 1];
const answers = [
  {
    label: "The most it could lose in a day was $75 million.",
    feedback: "Larger losses were possible. Look at the $900 loss above, which exceeds both cutoffs.",
  },
  {
    label: "Its model gave about a 5% chance of losing more than $75 million in a day.",
    feedback: "The remaining 5% of outcomes exceed the cutoff. VaR alone tells us little about how large those losses could be.",
    correct: true,
  },
  {
    label: "It had a 95% chance of losing exactly $75 million that day.",
    feedback: "The 95% includes gains and smaller losses too. It describes a range of outcomes.",
  },
];

const choiceStyle =
  "min-h-11 rounded-lg border border-[var(--ops-control-border)] px-4 py-2 text-sm hover:bg-[var(--ops-accent-soft)] aria-pressed:border-[var(--ops-accent-strong)] aria-pressed:bg-[var(--ops-accent-soft)] aria-pressed:font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export default function ValueAtRisk() {
  const [confidence, setConfidence] = useState<95 | 99>(95);
  const [answer, setAnswer] = useState<(typeof answers)[number]>();
  const cutoff = losses[confidence - 95];
  const beyond = losses.filter((loss) => loss > cutoff).length;

  return (
    <section id="value-at-risk" aria-labelledby="var-heading" className="scroll-mt-28">
      <InteractiveFrame>
        <div className="flex flex-wrap items-center gap-3">
          <TryItTag />
          <h3 id="var-heading" className="ops-interactive-title text-xl">Value at Risk (VaR)</h3>
        </div>
        <p className="ops-body mt-3 text-[15px] leading-6">
          Focus on the loss side of the histogram. <strong>Value at Risk</strong> estimates
          a loss cutoff for a chosen time period and confidence level. At 95% confidence,
          the model puts about 5% of outcomes beyond that cutoff.
        </p>
        <p className="ops-body mt-3 text-[15px] leading-6">
          Rank 100 equally likely one-day outcomes from the biggest gain to the
          biggest loss. Here are the six worst in this fictional portfolio.
          At 95%, take the 95th outcome. Try 99% and watch the cutoff move.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Confidence level">
          <span className="mr-1 text-sm font-medium">Confidence level</span>
          {([95, 99] as const).map((level) => (
            <button key={level} type="button" aria-pressed={confidence === level}
              onClick={() => setConfidence(level)} className={choiceStyle}>
              {level}%
            </button>
          ))}
        </div>
        <figure className="mt-5">
          <figcaption className="ops-body text-[15px]" aria-live="polite" aria-atomic="true">
            <strong>One-day VaR at {confidence}% is ${cutoff}.</strong>{" "}
            {beyond} of 100 outcomes {beyond === 1 ? "has a larger loss" : "have larger losses"}.
          </figcaption>
          <ol start={95} aria-label="Six largest one-day losses by rank"
            className="mt-4 grid grid-cols-6 gap-1 text-center text-xs tabular-nums sm:gap-3 sm:text-sm">
            {losses.map((loss, i) => (
              <li key={loss} className="flex flex-col justify-end">
                <span className="font-semibold">${loss}</span>
                <div aria-hidden="true" className="mt-1 flex h-24 items-end justify-center border-b border-[var(--ops-control-border)]">
                  <div className="w-4/5 max-w-16 rounded-t-sm" style={{
                    height: `${(loss / worst) * 100}%`,
                    background: loss > cutoff ? "var(--ops-error-strong)" : "var(--ops-accent-strong)",
                  }} />
                </div>
                <span className="mt-1">{95 + i}th</span>
                <span className="mt-1 h-5 font-semibold">{loss === cutoff && "VaR"}</span>
              </li>
            ))}
          </ol>
        </figure>
        <p className="ops-body mt-2 text-[15px] leading-6">
          The worst loss here stays at ${worst} either way. Changing the confidence
          level changes which loss you report. The portfolio still faces the same risks.
        </p>
        <fieldset className="mt-5 min-w-0 border-t border-[var(--ops-divider)]">
          <legend className="float-left mb-3 w-full pt-4 text-[15px] leading-6">
            Lehman Brothers reported a one-day 95% VaR of $75 million for its
            trading portfolio as of February 28, 2007. <strong>What did that figure mean?</strong>
          </legend>
          <div className="clear-both grid gap-2">
            {answers.map((option) => (
              <button key={option.label} type="button" aria-pressed={answer === option}
                className={choiceStyle + " text-left"} onClick={() => setAnswer(option)}>
                {option.label}
              </button>
            ))}
          </div>
          <div role="status">
            {answer && (
              <Feedback status={answer.correct ? "correct" : "incorrect"}>{answer.feedback}</Feedback>
            )}
          </div>
        </fieldset>
        <a className="mt-3 inline-block text-sm underline underline-offset-4"
          href="https://www.sec.gov/Archives/edgar/data/806085/000110465907027106/a07-10130_110q.htm"
          target="_blank" rel="noopener noreferrer">
          Read Lehman’s quarterly report, pages 70–71
        </a>
      </InteractiveFrame>
    </section>
  );
}
