"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { BlockMath } from "@/components/ui/Math";

const VALUE = 54.20;
const ROUNDS = [
  { round: 1, price: 45.0, buyers: 2 },
  { round: 2, price: 49.0, buyers: 5 },
  { round: 3, price: 52.0, buyers: 12 },
  { round: 4, price: 54.0, buyers: 25 },
];

function fmt(n: number, d = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export default function TradeAwayOpportunity() {
  const reduce = useReducedMotion();
  const [round, setRound] = useState(0);
  const current = ROUNDS[round];
  const potentialGain = ((VALUE - current.price) / current.price) * 100;
  const maxScale = 65;

  const advance = () => {
    if (round < ROUNDS.length - 1) setRound((r) => r + 1);
  };
  const reset = () => setRound(0);

  const pctOfScale = (v: number) => (v / maxScale) * 100;

  return (
    <div className="space-y-6">
      {/* Setup */}
      <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-slate-400">
          Twitter · A cash offer in April 2022
        </div>
        <p className="ops-body mt-2 text-[16px] leading-[1.6] text-slate-100">
          The <a className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" href="https://www.sec.gov/Archives/edgar/data/1418091/000119312522117720/d319190dex991.htm">merger agreement ↗</a> offered Twitter shareholders $54.20 in cash per share if the deal closed. Advance through four simulated bids. Only the offer price comes from the agreement. Prices and buyer counts in these rounds are model inputs.
        </p>
      </div>

      {/* Price scale visualization */}
      <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-slate-400">
          Price and remaining opportunity · Round {current.round} of {ROUNDS.length}
        </div>

        {/* Visual scale */}
        <div className="mt-5 space-y-3">
          {/* Value line */}
          <div className="flex items-center gap-3">
            <div className="w-24 flex-shrink-0 font-sans text-[11px] text-accent-cyan">Cash offer</div>
            <div className="relative h-7 flex-1 overflow-hidden rounded-lg border border-white/10 bg-ink-950/40">
              <div className="absolute inset-y-0 left-0 bg-accent-cyan/20" style={{ width: `${pctOfScale(VALUE)}%` }} />
              <div className="absolute inset-y-0 flex items-center px-3" style={{ left: `${pctOfScale(VALUE)}%`, transform: "translateX(-100%)" }}>
                <span className="font-sans text-[12px] text-accent-cyan">${fmt(VALUE)}</span>
              </div>
              <div className="absolute inset-y-0 border-l-2 border-accent-cyan/60" style={{ left: `${pctOfScale(VALUE)}%` }} />
            </div>
          </div>

          {/* Current price */}
          <div className="flex items-center gap-3">
            <div className="w-24 flex-shrink-0 font-sans text-[11px] text-accent-amber">Test bid</div>
            <div className="relative h-7 flex-1 overflow-hidden rounded-lg border border-white/10 bg-ink-950/40">
              <motion.div
                className="absolute inset-y-0 left-0 bg-accent-amber/25"
                animate={{ width: `${pctOfScale(current.price)}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-y-0 flex items-center px-3"
                animate={{ left: `${pctOfScale(current.price)}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }}
              >
                <span className="whitespace-nowrap font-sans text-[12px] text-accent-amber">${fmt(current.price)}</span>
              </motion.div>
            </div>
          </div>

          {/* Potential gain */}
          <div className="flex items-center gap-3">
            <div className="w-24 flex-shrink-0 font-sans text-[11px] text-accent-green">Gain left</div>
            <div className="relative h-7 flex-1 overflow-hidden rounded-lg border border-white/10 bg-ink-950/40">
              <motion.div
                className={cn("absolute inset-y-0 rounded-lg", potentialGain > 5 ? "bg-accent-green/25" : "bg-accent-red/20")}
                animate={{ width: `${pctOfScale(VALUE) - pctOfScale(current.price)}%`, left: `${pctOfScale(current.price)}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* Buyers entering */}
        <div className="mt-4 flex items-center gap-2">
          <span className="font-sans text-[12px] tracking-[0.01em] text-slate-400">Simulated buyers</span>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: current.buyers }, (_, i) => (
              <motion.span
                key={`${current.round}-${i}`}
                initial={reduce ? false : { opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                className="flex h-6 w-6 items-center justify-center rounded-full border border-accent-amber/30 bg-accent-amber/10 text-[10px] text-accent-amber"
                aria-hidden
              >
                ★
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* Calculation */}
      <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6">
        <div className="rounded-xl border border-white/10 bg-ink-950/40 px-4 py-3">
          <BlockMath>
            {String.raw`\text{If completed} = \frac{${fmt(VALUE)} - ${fmt(current.price)}}{${fmt(current.price)}} = ${fmt(potentialGain)}\%`}
          </BlockMath>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {round < ROUNDS.length - 1 ? (
          <button type="button" onClick={advance}
            className="rounded-full border border-accent-cyan/50 bg-accent-cyan/10 px-5 py-2 font-sans text-[13px] tracking-[0.01em] text-accent-cyan transition-colors hover:bg-accent-cyan/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50">
            Advance to round {current.round + 1} →
          </button>
        ) : (
          <button type="button" onClick={reset}
            className="rounded-full border border-white/20 px-5 py-2 font-sans text-[13px] tracking-[0.01em] text-slate-200 transition-colors hover:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/50">
            ↻ Reset
          </button>
        )}
      </div>

      {/* Conclusion */}
      <AnimatePresence>
        {round === ROUNDS.length - 1 && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-accent-cyan/30 bg-gradient-to-br from-accent-cyan/[0.08] via-white/[0.03] to-transparent p-5 sm:p-6"
          >
            <p className="ops-body text-[17px] leading-[1.5] text-white">
              Competition can raise the entry price. At $54.00 a share, only $0.20 remains if the deal closes, before fees and taxes.
            </p>
            <p className="ops-body mt-2 text-[15px] leading-[1.65] text-slate-200">
              The <a className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" href="https://www.sec.gov/Archives/edgar/data/876661/000087666122000890/ruleprovisionnotice.htm">NYSE notice ↗</a> confirms that common shares were exchanged for $54.20. In April, shareholders still faced the risk that the deal might fall through. A gap can compensate for risk and waiting time.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
