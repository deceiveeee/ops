"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { BlockMath } from "@/components/ui/Math";

function fmt(n: number, d = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

type Choice = "A" | "B";

export default function HighestReturnOpening() {
  const reduce = useReducedMotion();
  const [pick, setPick] = useState<Choice | null>(null);
  const [revealed, setRevealed] = useState(false);

  const npvA = 1.69 / 1.1 - 1.3;
  const npvB = 156 / 1.1 - 130;
  const higherReturn = "A";
  const higherNPV = "B";

  return (
    <div className="space-y-6">
      <p className="ops-body leading-7"><a className="underline" target="_blank" rel="noreferrer" href="https://www.sec.gov/Archives/edgar/data/1058090/000105809025000014/cmg-20241231.htm">Chipotle’s 2024 annual report</a> puts average opening costs near $1.3M after landlord payments. Compare that amount with 100 times the cost for a larger rollout. Assume one year, a 10% required return and a final cash payment including resale. All payoffs in these tests are Investing Studio assumptions.</p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {([
          { id: "A" as Choice, name: "One site", cost: "$1.3M", payoff: "$1.69M", tone: "cyan" as const },
          { id: "B" as Choice, name: "Full rollout", cost: "$130M", payoff: "$156M", tone: "amber" as const },
        ]).map((p) => (
          <button
            key={p.id}
            type="button"
            disabled={revealed}
            onClick={() => setPick(p.id)}
            className={cn(
              "rounded-2xl border p-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber/50 disabled:cursor-default",
              !revealed && (pick === p.id
                ? p.tone === "cyan" ? "border-accent-cyan/50 bg-accent-cyan/10" : "border-accent-amber/50 bg-accent-amber/10"
                : "border-white/12 hover:border-white/25"),
              revealed && p.id === higherReturn && "border-accent-cyan/40 bg-accent-cyan/[0.04]",
              revealed && p.id === higherNPV && "border-accent-amber/40 bg-accent-amber/[0.04]",
            )}
          >
            <div className={cn(
              "font-sans text-[12px] tracking-[0.01em]",
              p.tone === "cyan" ? "text-accent-cyan" : "text-accent-amber",
            )}>{p.name}</div>
            <div className="mt-3 space-y-1 text-[14px]">
              <div className="flex justify-between"><span className="text-slate-400">Investment</span><span className="font-sans text-white">{p.cost}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Payoff (1 yr)</span><span className="font-sans text-white">{p.payoff}</span></div>
            </div>
          </button>
        ))}
      </div>

      {!revealed && pick && (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="rounded-full border border-accent-amber/50 bg-accent-amber/10 px-5 py-2 font-sans text-[13px] tracking-[0.01em] text-accent-amber transition-colors hover:bg-accent-amber/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber/50"
        >
          Reveal the calculations
        </button>
      )}

      <AnimatePresence>
        {revealed && (
          <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-accent-cyan/25 bg-accent-cyan/[0.04] p-5">
                <div className="font-sans text-[12px] tracking-[0.01em] text-accent-cyan">One site</div>
                <div className="mt-3 rounded-xl border border-white/10 bg-ink-950/40 px-4 py-3">
                  <BlockMath>{String.raw`NPV_{1} = \frac{\$1.69}{1.10} - 1.3 \approx \$${fmt(npvA)}\,\text{M}`}</BlockMath>
                </div>
                <div className="mt-2 text-[13px] text-slate-300">IRR: <span className="font-sans text-accent-cyan">30%</span> · Required: 10%</div>
              </div>
              <div className="rounded-2xl border border-accent-amber/25 bg-accent-amber/[0.04] p-5">
                <div className="font-sans text-[12px] tracking-[0.01em] text-accent-amber">Full rollout</div>
                <div className="mt-3 rounded-xl border border-white/10 bg-ink-950/40 px-4 py-3">
                  <BlockMath>{String.raw`NPV_{100} = \frac{\$156}{1.10} - 130 \approx \$${fmt(npvB)}\,\text{M}`}</BlockMath>
                </div>
                <div className="mt-2 text-[13px] text-slate-300">IRR: <span className="font-sans text-accent-amber">20%</span> · Required: 10%</div>
              </div>
            </div>
            <div className="rounded-2xl border border-accent-amber/30 bg-gradient-to-br from-accent-amber/[0.08] via-white/[0.03] to-transparent p-5 sm:p-6">
              <p className="ops-body text-[17px] leading-[1.55] text-white">
                One site has the higher percentage return. Full rollout creates far more total value.
                If the company can choose only one, Full rollout is the economically superior choice.
              </p>
              <p className="ops-body mt-2 text-[15px] leading-[1.65] text-slate-200">
                A return percentage measures efficiency relative to capital invested. It does not
                measure the total dollars of value created.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
