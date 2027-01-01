"use client";

import { cn } from "@/lib/utils";
import { BlockMath } from "@/components/ui/Math";

export default function GoodCompanyVsGoodInvestment() {
  return (
    <div className="space-y-6">
      {/* Formula */}
      <div className="rounded-2xl border border-accent-cyan/25 bg-white/[0.03] p-5 sm:p-6">
        <div className="font-sans text-[12px] tracking-[0.01em] text-accent-cyan">
          Compare the results with each company’s forecast
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-ink-950/40 px-4 py-4">
          <BlockMath>
            {String.raw`\text{Gap} = \text{Revenue} - \text{Guidance midpoint}`}
          </BlockMath>
        </div>
        <p className="ops-body mt-3 text-[15px] leading-[1.65] text-slate-200">
          Guidance is the range management publishes for the coming quarter. Subtract its midpoint from actual revenue, then divide by that midpoint to compare two companies of different sizes. Each used its own fiscal calendar.
        </p>
      </div>

      {/* Two companies */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* NVIDIA */}
        <div className="rounded-2xl border border-accent-amber/25 bg-accent-amber/[0.04] p-5">
          <div className="font-sans text-[12px] tracking-[0.01em] text-accent-amber">
            NVIDIA · Q3 FY 2026
          </div>
          <div className="mt-3 space-y-2 text-[14px]">
            <Row label="Year-over-year growth" value="62%" />
            <Row label="Guidance midpoint" value="$54,000m" />
            <Row label="Revenue" value="$57,006m" />
            <div className="border-t border-white/10 pt-2">
              <Row label="Above midpoint" value="+$3,006m" tone="green" />
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-accent-cyan/20 bg-accent-cyan/[0.05] px-4 py-3">
            <BlockMath>{String.raw`3{,}006 / 54{,}000 \approx 5.57\%`}</BlockMath>
          </div>
          <p className="ops-body mt-2 text-[13px] leading-[1.55] text-slate-300">
            <a className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" href="https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2026/">August 27 outlook ↗</a> · <a className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" href="https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2026/default.aspx">November 19 results ↗</a><br />The August forecast allowed 2% either side of its midpoint. Sales for the quarter ended October 26, 2025 exceeded even the top of the range.
          </p>
        </div>

        {/* AMD */}
        <div className="rounded-2xl border border-accent-green/25 bg-accent-green/[0.04] p-5">
          <div className="font-sans text-[12px] tracking-[0.01em] text-accent-green">
            AMD · Q3 2025
          </div>
          <div className="mt-3 space-y-2 text-[14px]">
            <Row label="Year-over-year growth" value="36%" />
            <Row label="Guidance midpoint" value="$8,700m" />
            <Row label="Revenue" value="$9,246m" />
            <div className="border-t border-white/10 pt-2">
              <Row label="Above midpoint" value="+$546m" tone="green" />
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-accent-green/20 bg-accent-green/[0.05] px-4 py-3">
            <BlockMath>{String.raw`546 / 8{,}700 \approx 6.28\%`}</BlockMath>
          </div>
          <p className="ops-body mt-2 text-[13px] leading-[1.55] text-slate-300">
            <a className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" href="https://ir.amd.com/news-events/press-releases/detail/1257/amd-reports-second-quarter-2025-financial-results">August 5 outlook ↗</a> · <a className="underline underline-offset-4" target="_blank" rel="noopener noreferrer" href="https://ir.amd.com/news-events/press-releases/detail/1265/amd-reports-third-quarter-2025-financial-results">November 4 results ↗</a><br />AMD forecast $8.4 billion to $9 billion. Revenue in the quarter ended September 27, 2025 cleared the top by $246 million.
          </p>
        </div>
      </div>

      {/* Key insight */}
      <div className="rounded-2xl border border-accent-amber/30 bg-gradient-to-br from-accent-amber/[0.08] via-white/[0.03] to-transparent p-5 sm:p-6">
        <p className="ops-body text-[17px] leading-[1.5] text-white">
          NVIDIA grew faster. AMD beat its own midpoint by a larger percentage. Which stock did better?
        </p>
        <p className="ops-body mt-3 text-[15px] leading-[1.65] text-slate-200">
          You still need stock prices over the same dates and any dividends. To explain a price move, look for evidence of what investors expected just before the news. An August forecast from management leaves room for investors to change their minds by November.
        </p>
      </div>
    </div>
  );
}

function Row({ label, value, tone = "neutral" }: { label: string; value: string; tone?: "neutral" | "red" | "green" }) {
  const text = tone === "red" ? "text-accent-red" : tone === "green" ? "text-accent-green" : "text-white";
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-slate-300">{label}</span>
      <span className={cn("font-sans tabular-nums whitespace-nowrap", text)}>{value}</span>
    </div>
  );
}
