"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Choice = "A" | "B" | "neither" | "both";

const PROFILES = [
 {key: "A" as const, label: "VTI", quote: "VTI gained 2.28% in August 2025.", flaw: "A US market return says nothing about whether you can wait out a loss or when you need cash."},
 {key: "B" as const, label: "VXUS", quote: "VXUS gained 4.18% in August 2025.", flaw: "A stronger international return in one month gives you no rule for when to buy or sell."},
];

export default function TwoIncompletePhilosophiesOpening() {
  const reduce = useReducedMotion();
  const [choice, setChoice] = useState<Choice | null>(null);

  const isCorrect = choice === "neither";

  return (
    <div className="space-y-6">
      {/* Two profiles */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PROFILES.map((p) => (
          <div key={p.key}
            className={cn("rounded-2xl border p-5",
              choice === p.key ? "border-accent-amber/40 bg-accent-amber/[0.06]" : "border-white/12 bg-white/[0.03]")}>
            <div className="font-sans text-[12px] tracking-[0.01em] text-accent-cyan">
              {p.label}
            </div>
            <p className="ops-body mt-3 text-[16px] italic leading-[1.6] text-slate-100">
              {p.quote} <a className="text-sm underline" href={p.key === "A" ? "https://www.sec.gov/Archives/edgar/data/36405/000003640525000235/primary_doc.xml" : "https://www.sec.gov/Archives/edgar/data/736054/000073605425000149/primary_doc.xml"} target="_blank" rel="noreferrer">SEC filing</a>
            </p>
          </div>
        ))}
      </div>

      {/* Question */}
      <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6">
        <p className="ops-body text-[17px] leading-[1.6] text-slate-100">
          Which return gives you a complete rule for investing?
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {([
            { val: "A" as Choice, label: "VTI" },
            { val: "B" as Choice, label: "VXUS" },
            { val: "neither" as Choice, label: "Neither" },
            { val: "both" as Choice, label: "Both" },
          ]).map((o) => (
            <button key={o.val} type="button"
              disabled={isCorrect}
              onClick={() => setChoice(o.val)}
              className={cn(
                "rounded-full border px-5 py-2 text-[14px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50 disabled:cursor-default",
                !choice && "border-white/20 text-slate-200 hover:border-accent-cyan/60 hover:text-accent-cyan",
                choice === o.val && o.val === "neither" && "border-accent-green bg-accent-green/15 text-accent-green",
                choice === o.val && o.val !== "neither" && "border-accent-red bg-accent-red/15 text-accent-red",
                choice && choice !== o.val && "border-white/10 text-slate-500",
              )}>
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reveal */}
      <AnimatePresence>
        {choice && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4">
            <div className={cn("rounded-2xl border p-5 sm:p-6",
              isCorrect ? "border-accent-green/30 bg-accent-green/[0.05]" : "border-accent-red/30 bg-accent-red/[0.05]")}>
              <div className={cn("font-sans text-[12px] tracking-[0.01em]",
                isCorrect ? "text-accent-green" : "text-accent-red")}>
                {isCorrect ? "Correct" : "Choose again"}
              </div>
              <p className="ops-body mt-2 text-[16px] leading-[1.65] text-slate-100">
                {isCorrect ? "Exactly. A return describes what happened. A plan tells you what to do next." : "What would you do if the two funds traded places next month? Neither number supplies a decision rule."}
              </p>
            </div>

            {/* Why each is flawed */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {PROFILES.map((p) => (
                <div key={p.key} className="rounded-xl border border-accent-red/20 bg-accent-red/[0.04] p-4">
                  <div className="font-sans text-[12px] tracking-[0.01em] text-accent-red">
                    {p.label} · the flaw
                  </div>
                  <p className="ops-body mt-1.5 text-[13px] leading-[1.55] text-slate-100">{p.flaw}</p>
                </div>
              ))}
            </div>

            {/* Conclusion */}
            <div className="rounded-2xl border border-accent-cyan/30 bg-gradient-to-br from-accent-cyan/[0.08] via-white/[0.03] to-transparent p-5 sm:p-6">
              <p className="ops-body text-[18px] leading-[1.5] text-white">
                A sound investment philosophy must explain both why the strategy should work and why
                the investor can execute it successfully.
              </p>
              <p className="ops-body mt-3 text-[14px] leading-[1.65] text-slate-200">
                A belief about markets is the beginning, not the end. The next sections build the
                structure that turns a belief into a defensible plan.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
