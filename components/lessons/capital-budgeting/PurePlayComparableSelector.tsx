"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { InlineMath } from "@/components/ui/Math";

type CompKey = "a" | "b" | "c" | "d";

type Comparable = {
  key: CompKey;
  name: string;
  business: string;
  beta: number;
  source: string;
  concentration: string;
  cyclicality: string;
  geography: string;
  leverage: string;
  size: string;
  fit: "best" | "partial" | "weak";
  reasoning: string;
};

const RF = 4;
const MRP = 6;

// The companies are real. The four illustrative betas are scenario inputs only.
const COMPS: Comparable[] = [
  {
    key: "a", name: "Chipotle Mexican Grill", beta: 1.1, fit: "best",
    source: "https://www.sec.gov/Archives/edgar/data/1058090/000105809025000014/cmg-20241231.htm",
    business: "Operates fast-casual restaurants serving customizable meals.",
    concentration: "One main restaurant concept", cyclicality: "Compare customer traffic when budgets tighten.",
    geography: "Primarily US", leverage: "Count leases as well as loans.", size: "304 company-owned openings in 2024",
    reasoning: "Chipotle also runs its own kitchens and pays for ingredients, labor and occupancy. Its much larger footprint and different menu could change how costs and demand respond to a downturn.",
  },
  {
    key: "b", name: "McDonald’s", beta: 1.0, fit: "partial",
    source: "https://www.sec.gov/Archives/edgar/data/63908/000006390825000012/mcd-20241231.htm",
    business: "Operates restaurants and collects fees from franchisees.",
    concentration: "About 95% franchised at year-end 2024", cyclicality: "Check how fees respond to lower sales.",
    geography: "More than 100 countries", leverage: "Compare rent commitments and incoming franchise rents.",
    size: "43,477 restaurants at year-end 2024",
    reasoning: "The same customers might buy lunch at either chain. But a franchisee pays many of the costs that CAVA bears directly. Check the shares of sales and fees before transferring a risk estimate.",
  },
  {
    key: "c", name: "Ruth’s Hospitality · before acquisition", beta: 1.5, fit: "weak",
    source: "https://www.sec.gov/Archives/edgar/data/940944/000119312523133302/d280583dex991.htm",
    business: "Fine dining at Ruth’s Chris Steak House.",
    concentration: "Steakhouses", cyclicality: "Test whether guests cut out special dinners sooner than routine lunches.",
    geography: "International", leverage: "Separate company costs from franchisee costs.",
    size: "154 locations at the May 2023 announcement",
    reasoning: "The occasions, service model and spending per visit differ. Darden acquired the company in 2023. Historical information is available, but there is no separate current share price for this business.",
  },
  {
    key: "d", name: "Apple", beta: 0.8, fit: "weak",
    source: "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm",
    business: "Devices, software and services.",
    concentration: "Consumer technology", cyclicality: "Check the timing of device upgrades.",
    geography: "Global", leverage: "Review borrowing and supplier commitments.", size: "Global distribution",
    reasoning: "Opening a retail store does not make a hardware maker a close match. Customers can delay replacing a phone. Product cycles and service renewals affect cash flows differently from lunch traffic.",
  },
];

const fitTone: Record<string, { text: string; border: string; bg: string; label: string }> = {
  best: { text: "text-accent-green", border: "border-accent-green/40", bg: "bg-accent-green/[0.06]", label: "Most informative" },
  partial: { text: "text-accent-amber", border: "border-accent-amber/40", bg: "bg-accent-amber/[0.06]", label: "Partially informative" },
  weak: { text: "text-accent-red", border: "border-accent-red/40", bg: "bg-accent-red/[0.06]", label: "Weak proxy" },
};

export default function PurePlayComparableSelector() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<CompKey | null>(null);
  const comp = selected ? COMPS.find((c) => c.key === selected)! : null;
  const tone = comp ? fitTone[comp.fit] : null;

  const requiredReturn = comp ? RF + comp.beta * MRP : null;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-accent-cyan">
          The analytical problem
        </div>
        <p className="ops-body mt-3 text-[16px] leading-[1.65] text-slate-100">
          <a className="underline" href="https://www.sec.gov/Archives/edgar/data/1639438/000162828025007882/cava-20241229.htm" target="_blank" rel="noreferrer">CAVA</a> operated 367 fast-casual restaurants at the end of fiscal 2024.
          To assess opening another US location, which business would you study first?
          Read the operating evidence. All betas, the 4% base rate and the 6% market premium are practice inputs.
          Compare them to see why the choice matters for the project’s
        </p>
        <div className="mt-3">
          <InlineMath>{String.raw`\beta_{\text{project}}`}</InlineMath>
          <span className="text-slate-300">?</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {COMPS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setSelected(c.key)}
            className={cn(
              "rounded-2xl border p-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber/50",
              selected === c.key
                ? cn(fitTone[c.fit].border, fitTone[c.fit].bg)
                : "border-white/12 bg-white/[0.02] hover:border-white/25",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[15px] font-medium text-white">{c.name}</span>
              <span className={cn("font-sans text-[11px]", selected === c.key ? fitTone[c.fit].text : "text-slate-400")}>
                Test β = {c.beta}
              </span>
            </div>
            <p className="ops-body mt-2 text-[13px] leading-[1.55] text-slate-300">{c.business}</p>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {comp && tone && requiredReturn !== null && (
          <motion.div
            key={comp.key}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : undefined}
            transition={{ duration: 0.25 }}
            className={cn("rounded-2xl border p-5 sm:p-6", tone.border, tone.bg)}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className={cn("font-sans text-[12px] tracking-[0.01em]", tone.text)}>
                {tone.label}
              </span>
              <span className="font-sans text-[13px] tabular-nums text-slate-300">
                required return ≈ {RF}% + {comp.beta}×{MRP}% = {(RF + comp.beta * MRP).toFixed(1)}%
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Detail label="Business concentration" value={comp.concentration} />
              <Detail label="Cyclicality" value={comp.cyclicality} />
              <Detail label="Geography" value={comp.geography} />
              <Detail label="Leverage" value={comp.leverage} />
              <Detail label="Size" value={comp.size} />
              <Detail label="Practice beta" value={`${comp.beta}`} />
            </div>

            <p className="ops-body mt-4 text-[15px] leading-[1.7] text-slate-100">
              {comp.reasoning}{" "}
              <a className="underline" href={comp.source} target="_blank" rel="noreferrer">Read the company disclosure ↗</a>
            </p>

            {comp.fit === "best" && (
              <div className="mt-4 rounded-xl border border-accent-green/25 bg-ink-950/40 px-4 py-4">
                <p className="ops-body text-[15px] leading-[1.65] text-slate-100">
                  A pure play is a company whose value is primarily generated by the same
                  business activity as the project being evaluated. Even the best comparable is
                  not perfect — its beta is <span className="text-white">evidence</span>, not exact
                  truth. The investor uses it to construct a reasonable discount-rate range and
                  tests whether the investment conclusion survives across that range.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-2xl border border-accent-amber/25 bg-accent-amber/[0.05] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-accent-amber">
          Practical sequence
        </div>
        <ol className="mt-4 space-y-2">
          {[
            "Identify the economic activity generating the cash flows.",
            "Find publicly traded companies concentrated in that activity.",
            "Examine whether their business model, customers, cyclicality, operating leverage, geography, and growth stage are comparable.",
            "Use their betas as evidence, not as exact truth.",
            "Construct a reasonable discount-rate range.",
            "Test whether the investment conclusion changes across the range.",
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-accent-amber/40 bg-accent-amber/10 px-1 font-sans text-[11px] text-accent-amber">
                {i + 1}
              </span>
              <span className="text-[15px] leading-[1.6] text-slate-200">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-ink-950/40 px-3 py-2.5">
      <div className="font-sans text-[12px] tracking-[0.01em] text-slate-400">{label}</div>
      <div className="mt-1 text-[13px] text-slate-100">{value}</div>
    </div>
  );
}
