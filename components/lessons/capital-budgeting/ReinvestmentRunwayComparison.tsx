"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

function fmt(n: number, d = 1) {
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export default function ReinvestmentRunwayComparison() {
  const [returnA, setReturnA] = useState(25);
  const [capitalA, setCapitalA] = useState(149);
  const [returnB, setReturnB] = useState(18);
  const [capitalB, setCapitalB] = useState(502.7);
  const [years, setYears] = useState(10);
  const [required, setRequired] = useState(10);

  const excessA = (returnA - required) / 100;
  const excessB = (returnB - required) / 100;
  const annualA = excessA * capitalA;
  const annualB = excessB * capitalB;
  // Simplified: approximate value creation ≈ annual excess return × years (no discounting for simplicity)
  const valueA = annualA * years;
  const valueB = annualB * years;

  return (
    <div className="space-y-6">
      <p><a className="underline" href="https://www.sec.gov/Archives/edgar/data/1058090/000105809025000014/cmg-20241231.htm" target="_blank" rel="noreferrer">Chipotle’s 2024 filing</a> budgeted $149M for existing restaurants and $502.7M for new construction before landlord payments in 2025. Start with those two amounts. Repeating the spending each year, the rates and the duration are your test assumptions.</p>
      <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <Slider label="Required return" value={required} min={5} max={20} step={0.5} suffix="%" onChange={setRequired} />
          <Slider label="Runway (years)" value={years} min={3} max={20} step={1} onChange={setYears} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Existing locations */}
        <div className="rounded-2xl border border-accent-cyan/25 bg-accent-cyan/[0.04] p-5">
          <div className="font-sans text-[12px] tracking-[0.01em] text-accent-cyan">Existing restaurants</div>
          <div className="mt-3 space-y-3">
            <Slider label="Incremental return" value={returnA} min={5} max={40} step={1} suffix="%" onChange={setReturnA} />
            <Slider label="Annual investment" value={capitalA} min={1} max={500} step={1} prefix="$" suffix="M" onChange={setCapitalA} />
          </div>
          <div className="mt-3 space-y-1 border-t border-white/10 pt-3 text-[13px]">
            <div className="flex justify-between"><span className="text-slate-400">Excess return</span><span className="font-sans text-white">{fmt(returnA - required)}%</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Annual excess earnings</span><span className="font-sans text-accent-green">${fmt(annualA)}M/yr</span></div>
            <div className="flex justify-between"><span className="text-slate-400">{years}-yr total</span><span className="font-sans text-accent-green">${fmt(valueA)}M</span></div>
          </div>
        </div>
        {/* New locations */}
        <div className="rounded-2xl border border-accent-amber/25 bg-accent-amber/[0.04] p-5">
          <div className="font-sans text-[12px] tracking-[0.01em] text-accent-amber">New construction</div>
          <div className="mt-3 space-y-3">
            <Slider label="Incremental return" value={returnB} min={5} max={40} step={1} suffix="%" onChange={setReturnB} />
            <Slider label="Annual investment" value={capitalB} min={100} max={1200} step={0.1} prefix="$" suffix="M" onChange={setCapitalB} />
          </div>
          <div className="mt-3 space-y-1 border-t border-white/10 pt-3 text-[13px]">
            <div className="flex justify-between"><span className="text-slate-400">Excess return</span><span className="font-sans text-white">{fmt(returnB - required)}%</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Annual excess earnings</span><span className="font-sans text-accent-green">${fmt(annualB)}M/yr</span></div>
            <div className="flex justify-between"><span className="text-slate-400">{years}-yr total</span><span className="font-sans text-accent-green">${fmt(valueB)}M</span></div>
          </div>
        </div>
      </div>

      <div className={cn("rounded-2xl border p-5 sm:p-6", valueB > valueA ? "border-accent-amber/25 bg-accent-amber/[0.05]" : "border-accent-cyan/25 bg-accent-cyan/[0.05]")}>
        <p className="ops-body text-[16px] leading-[1.7] text-slate-100">
          {Math.abs(valueB - valueA) < 1e-8 ? "The totals match." :
            (valueB > valueA ? "New locations" : "Existing locations") + " finish ahead by $" + fmt(Math.abs(valueB - valueA)) + "M."}
          {" "}A negative amount means the model earns less than the required return. You can reject both plans.
        </p>
        <p className="ops-body mt-2 text-[14px] leading-[1.6] text-slate-400">
          Each year we test one fresh investment for one year only. Multiply that year’s capital by its return above the required rate, then add the results without discounting. These totals measure excess earnings. For NPV, model all future payments and discount them.
        </p>
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step, suffix, prefix, onChange }: {
  label: string; value: number; min: number; max: number; step: number;
  suffix?: string; prefix?: string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="flex items-baseline justify-between font-sans text-[12px] tracking-[0.01em] text-slate-400">
        <span>{label}</span><span className="text-[14px] tabular-nums text-accent-amber">{prefix}{value}{suffix}</span>
      </label>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-accent-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber/50"
        aria-label={label} aria-valuetext={`${prefix ?? ""}${value}${suffix ?? ""}`} />
    </div>
  );
}
