"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Stage = 0 | 1 | 2 | 3 | 4;

const REVEALS = [
  {label: "Look inside", text: "VXUS holds stocks outside the United States. VTI covers the US market.", impact: "You compared two different parts of the world."},
  {label: "Calculate the gap", text: "4.18% minus 2.28% gives 1.90 percentage points.", impact: "That is a return difference. How much came from following different markets?"},
  {label: "Check the contents", text: "Each filing gives a monthly total return, including reinvested distributions.", impact: "Fund expenses already affect the published return. Subtracting them again would count them twice."},
  {label: "Choose the comparison", text: "For VXUS, find the return on the international index the fund tracks for August in US dollars.", impact: "Compare over matching dates. A gap can reflect fees or trading costs, even with no stock picking."},
];
export default function FundAdvertisementOpening() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>(0);
  const [initialAnswer, setInitialAnswer] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Advertisement */}
      <div className="rounded-2xl border border-accent-cyan/25 bg-accent-cyan/[0.05] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-accent-cyan">
          Vanguard · August 2025 · SEC fund reports
        </div>
        <div className="mt-4 rounded-xl border border-white/10 bg-ink-950/40 p-5">
          <p className="text-[20px] font-medium text-white">
            <a className="underline" href="https://www.sec.gov/Archives/edgar/data/736054/000073605425000149/primary_doc.xml" target="_blank" rel="noreferrer">VXUS</a> returned 4.18%. <a className="underline" href="https://www.sec.gov/Archives/edgar/data/36405/000003640525000235/primary_doc.xml" target="_blank" rel="noreferrer">VTI</a> returned 2.28%.
          </p>
        </div>
      </div>

      {/* Initial question */}
      {stage === 0 && (
        <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6">
          <p className="ops-body text-[17px] leading-[1.6] text-slate-100">
            Does the 1.90-point gap prove the VXUS manager made better decisions?
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: "Yes, clearly", val: "yes" },
              { label: "Probably", val: "probably" },
              { label: "Not enough information", val: "need-more" },
            ].map((o) => (
              <button key={o.val} type="button"
                onClick={() => { setInitialAnswer(o.val); setStage(1); }}
                className="rounded-full border border-white/20 px-5 py-2 text-[14px] text-slate-200 transition-colors hover:border-accent-cyan/60 hover:text-accent-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50">
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Progressive reveals */}
      {stage > 0 && (
        <div className="space-y-3">
          {REVEALS.slice(0, stage).map((r, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-accent-amber/25 bg-accent-amber/[0.04] p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-accent-amber/40 font-sans text-[10px] text-accent-amber">{i + 1}</span>
                <span className="font-sans text-[12px] tracking-[0.01em] text-accent-amber">{r.label}</span>
              </div>
              <p className="ops-body mt-2 text-[15px] leading-[1.6] text-slate-100">{r.text}</p>
              <p className="ops-body mt-1 text-[13px] leading-[1.55] text-slate-300">{r.impact}</p>
            </motion.div>
          ))}

          {stage < REVEALS.length && (
            <button type="button" onClick={() => setStage((s) => Math.min(REVEALS.length, s + 1) as Stage)}
              className="rounded-full border border-accent-cyan/50 bg-accent-cyan/10 px-5 py-2 font-sans text-[13px] tracking-[0.01em] text-accent-cyan transition-colors hover:bg-accent-cyan/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50">
              Reveal more →
            </button>
          )}
        </div>
      )}

      {/* Conclusion */}
      <AnimatePresence>
        {stage === REVEALS.length && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-accent-cyan/30 bg-gradient-to-br from-accent-cyan/[0.08] via-white/[0.03] to-transparent p-5 sm:p-6"
          >
            <p className="ops-body text-[17px] leading-[1.5] text-white">
              Performance can only be evaluated relative to an{" "}
              <span className="text-accent-cyan">appropriate alternative</span>. VXUS beat VTI
              by 1.90 percentage points that month. To judge how closely VXUS tracked its market,
              compare it with its own international benchmark for August 2025 in US dollars.
            </p>
            {initialAnswer && initialAnswer !== "need-more" && (
              <p className="ops-body mt-3 text-[14px] leading-[1.6] text-slate-300">
                Start with the holdings next time you see a ranking.
                The missing context changed the conclusion entirely.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
