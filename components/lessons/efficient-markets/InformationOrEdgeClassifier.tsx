"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Category = "known" | "expectation" | "edge" | "opinion";

type Card = { id: string; text: string; correct: Category; explanation: string };

const CARDS: Card[] = [
  {
    id: "c1",
    text: "NVIDIA reported $51.2 billion in data center revenue for its third quarter of FY 2026.",
    correct: "known",
    explanation: "The November release made this figure available to everyone.",
  },
  {
    id: "c2",
    text: "The level of future chip demand investors already assume in today’s NVIDIA share price.",
    correct: "expectation",
    explanation: "This is an expectation you would have to estimate. The last earnings report cannot tell you how much demand buyers expect.",
  },
  {
    id: "c3",
    text: "Check whether the cloud customers’ published spending plans point to faster chip demand than the price implies.",
    correct: "edge",
    explanation: "A verifiable difference between customer plans and the growth investors expect could matter. Check how much of that spending could actually go to NVIDIA.",
  },
  {
    id: "c4",
    text: "NVIDIA posted record sales, so its shares must be cheap.",
    correct: "opinion",
    explanation: "A sales record says little about what one share is worth at the current price.",
  },
  {
    id: "c5",
    text: "NVIDIA’s August revenue forecast centered on $54 billion.",
    correct: "known",
    explanation: "The forecast was uncertain, but the fact that NVIDIA published that number was public.",
  },
  {
    id: "c6",
    text: "Test whether a shift toward data center sales could change profit margins more than investors expect.",
    correct: "edge",
    explanation: "Compare actual costs and the mix of products with the margins implied by the price. Only a well-supported difference could give you an advantage.",
  },
  {
    id: "c7",
    text: "NVIDIA’s earnings rose, so the stock must rise again.",
    correct: "opinion",
    explanation: "The claim overlooks the price and how much growth investors may have already expected.",
  },
];

const OPTIONS: { key: Category; label: string; tone: "cyan" | "amber" | "green" | "red" }[] = [
  { key: "known", label: "Known information", tone: "cyan" },
  { key: "expectation", label: "Market expectation", tone: "amber" },
  { key: "edge", label: "Possible edge", tone: "green" },
  { key: "opinion", label: "Unsupported opinion", tone: "red" },
];

const toneText: Record<string, string> = { cyan: "text-accent-cyan", amber: "text-accent-amber", green: "text-accent-green", red: "text-accent-red" };
const toneBorder: Record<string, string> = { cyan: "border-accent-cyan/40", amber: "border-accent-amber/40", green: "border-accent-green/40", red: "border-accent-red/40" };
const toneBg: Record<string, string> = { cyan: "bg-accent-cyan/[0.06]", amber: "bg-accent-amber/[0.06]", green: "bg-accent-green/[0.06]", red: "bg-accent-red/[0.06]" };

export default function InformationOrEdgeClassifier() {
  const reduce = useReducedMotion();
  const [picks, setPicks] = useState<Record<string, Category>>({});
  const assign = (id: string, c: Category) => setPicks((p) => ({ ...p, [id]: c }));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-accent-cyan/25 bg-accent-cyan/[0.05] p-5 sm:p-6">
        <p className="ops-body text-[15px] leading-[1.65] text-slate-100">
          Classify each statement. The distinction between information and edge is the most important
          analytical skill in this lesson.
        </p>
      </div>

      <div className="space-y-4">
        {CARDS.map((card) => {
          const pick = picks[card.id];
          const isCorrect = pick === card.correct;
          return (
            <div key={card.id} className="rounded-xl border border-white/10 bg-ink-950/30 p-4">
              <p className="text-[15px] leading-[1.55] text-slate-100">{card.text}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {OPTIONS.map((o) => {
                  const isPicked = pick === o.key;
                  return (
                    <button key={o.key} type="button"
                      onClick={() => assign(card.id, o.key)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-[12px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50",
                        !isPicked && "border-white/15 text-slate-300 hover:border-white/30",
                        isPicked && cn(toneBorder[o.tone], toneBg[o.tone], toneText[o.tone]),
                      )}>
                      {o.label}
                    </button>
                  );
                })}
              </div>
              <AnimatePresence>
                {pick && (
                  <motion.div initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
                    <p className={cn("mt-2.5 text-[13px] leading-[1.55]", isCorrect ? "text-accent-green" : "text-accent-red")}>
                      {isCorrect ? "✓ " : "✗ Reconsider — "}<span className="text-slate-300">{card.explanation}</span>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
