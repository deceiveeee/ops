"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const PROFILE = {
  author: "Warren Buffett",
  recipient: "Trustee for his wife",
  source: "2013 letter to shareholders",
  page: "Printed page 20",
};
const PHILOSOPHY = "Buffett asked the trustee to put 90% of the cash in a very low-cost S&P 500 index fund and 10% in short-term US government bonds.";
const EVAL_QUESTIONS = [
  "What would the trustee buy with each $100?",
  "Why might Buffett have put a limit on fees?",
  "What does the stock fund leave out?",
  "Which bills would the bonds have to cover?",
  "What benchmark would reflect both holdings?",
  "What would you need to know before using this split yourself?",
];
const MISSING_ITEMS = [
  "The amount and timing of withdrawals. A 10% reserve could last months or years depending on spending.",
  "A rule for restoring the split after prices move.",
  "Which bond maturities to use and how to compare costs.",
  "Whether this mix could cover your next large expense after a stock market fall.",
];
const STRENGTHS = [
  "The trustee can translate every $100 into $90 for the stock fund and $10 for short-term government bonds.",
  "The fund tracks many large US businesses. Low fees leave more of their return with the owner.",
  "A comparison could combine the two assets in those weights. Comparing only to stocks ignores the bond allocation.",
];

export default function PhilosophyCaseStudy() {
  const reduce = useReducedMotion();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="space-y-6">
      {/* Investor profile */}
      <div className="rounded-2xl border border-accent-cyan/25 bg-accent-cyan/[0.05] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-accent-cyan">
          Berkshire Hathaway · A decision at home
        </div>
        <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {Object.entries(PROFILE).map(([k, v]) => (
            <li key={k} className="flex items-start gap-2 text-[13px] leading-[1.55] text-slate-100">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-cyan" aria-hidden />{v}
            </li>
          ))}
        </ul>
      </div>

      {/* Instructions in Buffett’s will · paraphrased */}
      <div className="rounded-2xl border border-accent-amber/25 bg-accent-amber/[0.05] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-accent-amber">
          Instructions in Buffett’s will · paraphrased
        </div>
        <p className="ops-body mt-3 text-[16px] italic leading-[1.65] text-slate-100">
          {PHILOSOPHY} <a href="https://www.berkshirehathaway.com/letters/2013ltr.pdf#page=19" target="_blank" rel="noreferrer" className="underline">Read the letter</a>
        </p>
      </div>

      {/* Evaluation questions */}
      <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-slate-400">
          Evaluate the philosophy
        </div>
        <p className="ops-body mt-2 text-[14px] leading-[1.6] text-slate-300">
          Draft brief responses to each question. An example review will become available once you
          submit.
        </p>

        <div className="mt-4 space-y-4">
          {EVAL_QUESTIONS.map((q, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-ink-950/30 p-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-accent-cyan/40 font-sans text-[11px] text-accent-cyan">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-medium text-white">{q}</div>
                  <textarea
                    value={answers[i] ?? ""}
                    onChange={(e) => setAnswers((p) => ({ ...p, [i]: e.target.value }))}
                    disabled={revealed}
                    rows={2}
                    placeholder="Draft your analysis…"
                    className="ops-body mt-2 w-full resize-y rounded-xl border border-white/15 bg-ink-950/60 px-4 py-3 text-[14px] text-slate-100 placeholder:text-slate-500 focus:border-accent-cyan/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/30 disabled:opacity-70"
                    aria-label={q} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {!revealed ? (
            <button type="button"
              onClick={() => setRevealed(true)}
              className="rounded-full border border-accent-cyan/50 bg-accent-cyan/10 px-5 py-2 font-sans text-[13px] tracking-[0.01em] text-accent-cyan transition-colors hover:bg-accent-cyan/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50">
              Reveal expert review →
            </button>
          ) : (
            <button type="button"
              onClick={() => setRevealed(false)}
              className="rounded-full border border-white/20 px-5 py-2 font-sans text-[13px] tracking-[0.01em] text-slate-200 transition-colors hover:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50">
              ← Hide expert review
            </button>
          )}
        </div>
      </div>

      {/* Expert review */}
      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4">
            <div className="rounded-2xl border border-accent-green/25 bg-accent-green/[0.05] p-5 sm:p-6">
              <div className="font-sans text-[12px] tracking-[0.01em] text-accent-green">
                Strengths of the philosophy
              </div>
              <ul className="mt-3 space-y-2">
                {STRENGTHS.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-slate-100">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-green" aria-hidden />{s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-accent-amber/30 bg-accent-amber/[0.05] p-5 sm:p-6">
              <div className="font-sans text-[12px] tracking-[0.01em] text-accent-amber">
                Likely missing items
              </div>
              <p className="ops-body mt-2 text-[14px] leading-[1.6] text-slate-200">
                A strong analysis typically identifies one or more of the following gaps:
              </p>
              <ul className="mt-3 space-y-2">
                {MISSING_ITEMS.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-slate-100">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-amber" aria-hidden />{m}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-accent-cyan/30 bg-gradient-to-br from-accent-cyan/[0.08] via-white/[0.03] to-transparent p-5 sm:p-6">
              <p className="ops-body text-[15px] leading-[1.65] text-slate-100">
                Multiple defensible conclusions exist. The point is not to mark the philosophy
                right or wrong, but to identify where the rules are concrete enough to be tested
                and where they remain aspirational.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
