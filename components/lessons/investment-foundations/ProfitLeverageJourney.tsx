"use client";

import { useState } from "react";
import { useIFProgress } from "@/lib/if-progress";
import { CASE_RESULTS, INCOME_ROWS, money } from "./FinancialStatementCase";
import StatementInvestigationShell, {
  DefinitionStrip,
  StatementChoice,
  StatementFeedback,
  StatementMetric,
  StatementPanel,
  type StatementInvestigationStep,
  type StatementSceneProps,
} from "./StatementInvestigationShell";

const SLUG = "if-4-4-read-profit-and-leverage";
const STEPS: readonly StatementInvestigationStep[] = [
  { label: "Classify the expense", title: "Expense category changes the subtotal", guide: "Operating, financing, and capital expenditures enter the statements differently. The classification changes operating income, assets, and later depreciation.", instruction: "Classify all three expenditures.", next: "Follow the costs" },
  { label: "Follow the costs", title: "Trace revenue to the shareholder residual", guide: "Read down the statement. Where do interest and tax come out?", instruction: "Reveal every line in the waterfall.", next: "Build the ratios" },
  { label: "Build the ratios", title: "Scale profit and debt to compatible denominators", guide: "A ratio is meaningful only when its numerator, denominator, tax basis, and period convention are explicit.", instruction: "Open and verify all five ratio files.", next: "Diagnose the gap" },
  { label: "Diagnose the gap", title: "Explain operating margin versus net margin", guide: "The final source concepts connect ROE to common equity and connect the margin gap to interest and taxes.", instruction: "Check both answers and save your findings.", next: "Open Lesson 4.5" },
];

export default function ProfitLeverageJourney() {
  return <StatementInvestigationShell lessonSlug={SLUG} ariaLabel="Profit and leverage investigation" steps={STEPS} renderStep={(step, onComplete) => step === 0 ? <ExpenseClassifier onComplete={onComplete} /> : step === 1 ? <IncomeWaterfall onComplete={onComplete} /> : step === 2 ? <RatioBuilder onComplete={onComplete} /> : <MarginDiagnosis onComplete={onComplete} />} nextLesson={{ href: "/lessons/if-4-5-repair-the-investor-view", label: "Continue to analyst adjustments" }} />;
}

const EXPENSES = [
  { prompt: "Microsoft’s $25,654m of sales and marketing costs", answer: "operating", note: "They support current-period operations and enter operating expense." },
  { prompt: "The $2,385m of interest expense in Note 3", answer: "financing", note: "It is a financing expense below operating income in the source waterfall." },
  { prompt: "Microsoft’s $64,551m cash investment in property and equipment", answer: "capital", note: "It is capitalized as an asset, then allocated through depreciation rather than expensed immediately as ordinary operating cost." },
];

function ExpenseClassifier({ onComplete }: StatementSceneProps) {
  const [index, setIndex] = useState(0); const [selected, setSelected] = useState(""); const item = EXPENSES[index]; const correct = selected === item.answer;
  const advance = () => { if (index === EXPENSES.length - 1) return onComplete(); setIndex((current) => current + 1); setSelected(""); };
  return <div><DefinitionStrip term="accrual accounting">A credit sale can count as revenue before payment. Costs also follow recognition rules. Running the business creates operating expenses, borrowing creates interest, and equipment used for years is a capital expenditure.</DefinitionStrip><p className="ops-body-strong mt-5 text-lg text-white">{item.prompt}</p><div className="mt-4 grid gap-3 sm:grid-cols-3">{[["operating","Operating expense"],["financing","Financing expense"],["capital","Capital expenditure"]].map(([id,label]) => <StatementChoice key={id} onClick={() => setSelected(id)} disabled={Boolean(selected)} correct={Boolean(selected) && id === item.answer} incorrect={selected === id && !correct}>{label}</StatementChoice>)}</div>{selected && <><StatementFeedback correct={correct}>{correct ? item.note : item.note}</StatementFeedback><button type="button" onClick={advance} className="mt-4 rounded-full border border-accent-amber/40 bg-accent-amber/10 px-5 py-2 text-sm font-semibold text-accent-amber">{index === EXPENSES.length - 1 ? "Finish classification" : "Next expenditure"}</button></>}</div>;
}

function IncomeWaterfall({ onComplete }: StatementSceneProps) {
  const [revealed, setRevealed] = useState(1);
  const next = () => setRevealed((count) => Math.min(INCOME_ROWS.length, count + 1));
  return <div><StatementPanel><div className="flex items-center justify-between border-b border-white/10 pb-3"><span className="font-semibold text-white">Microsoft income statement</span><span className="text-xs text-slate-500">USD millions · FY 2025</span></div><div className="mt-3 space-y-2">{INCOME_ROWS.slice(0, revealed).map((row) => <div key={row.label} className={`flex items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm ${row.label === "Operating income" || row.label === "Net income" ? "border border-accent-amber/20 bg-accent-amber/[0.06]" : ""}`}><span className="text-slate-300">{row.label}</span><span className="tabular-nums text-white">{money(row.amount)}</span></div>)}</div></StatementPanel><div className="mt-4 flex items-center justify-between gap-4"><span className="text-sm text-slate-400">{revealed} of {INCOME_ROWS.length} lines visible</span>{revealed < INCOME_ROWS.length ? <button type="button" onClick={next} className="rounded-full border border-accent-amber/40 bg-accent-amber/10 px-5 py-2 text-sm font-semibold text-accent-amber">Reveal next line</button> : <button type="button" onClick={onComplete} className="rounded-full border border-accent-green/40 bg-accent-green/10 px-5 py-2 text-sm font-semibold text-accent-green">Verify the waterfall</button>}</div>{revealed === INCOME_ROWS.length && <StatementFeedback correct>Microsoft earned $128,528m in operating income on $281,724m in sales. Other expenses, net of income, took $4,901m and taxes took $21,795m. That left $101,832m.</StatementFeedback>}</div>;
}

const RATIOS = [
  { id: "op", label: "Operating margin", formula: "$128,528m ÷ $281,724m", result: "45.6%", detail: "Operating profit per dollar of revenue" },
  { id: "net", label: "Net margin", formula: "$101,832m ÷ $281,724m", result: "36.1%", detail: "Net income per dollar of revenue" },
  { id: "roe", label: "Return on equity", formula: "$101,832m ÷ $305,978m", result: "33.3%", detail: "Average equity = ($268,477m + $343,479m) ÷ 2. Use the opening and closing balances." },
  { id: "debt", label: "Debt to capital", formula: "$43,151m ÷ ($43,151m + $343,479m)", result: "11.2%", detail: "Add $2,999m due within a year and $40,152m due later. This ratio excludes lease liabilities." },
  { id: "coverage", label: "Interest coverage", formula: "$128,528m ÷ $2,385m", result: "53.9x", detail: "Note 3 separates interest expense from other amounts. It includes interest on finance leases." },
];

function RatioBuilder({ onComplete }: StatementSceneProps) {
  const [opened, setOpened] = useState<string[]>([]); const [active, setActive] = useState("op"); const ratio = RATIOS.find((item) => item.id === active) ?? RATIOS[0];
  const open = (id: string) => { setActive(id); setOpened((current) => current.includes(id) ? current : [...current, id]); };
  return <div><div className="flex flex-wrap gap-2">{RATIOS.map((item) => <button key={item.id} type="button" onClick={() => open(item.id)} className={`rounded-full border px-4 py-2 text-sm ${active === item.id ? "border-accent-cyan/40 bg-accent-cyan/[0.06] text-accent-cyan" : "border-white/10 bg-white/[0.03] text-slate-300"}`}>{item.label}</button>)}</div><StatementPanel className="mt-4"><div className="ops-caption text-[12px] text-slate-500">{ratio.label}</div><div className="mt-4 grid gap-3 sm:grid-cols-2"><StatementMetric label="Construction" value={ratio.formula} detail="Named numerator and denominator" tone="cyan" /><StatementMetric label="Verified result" value={ratio.result} detail={ratio.detail} tone="green" /></div></StatementPanel><div className="mt-4 rounded-xl border border-accent-amber/20 bg-accent-amber/[0.06] p-4 text-sm leading-6 text-slate-300"><span className="font-semibold text-accent-amber">Compatibility check: </span>period income is divided by an average balance-sheet amount where possible. Negative or tiny denominators need separate interpretation.</div><div className="mt-4 flex items-center justify-between gap-4"><span className="text-sm text-slate-400">{opened.length} of {RATIOS.length} ratios verified</span><button type="button" disabled={opened.length < RATIOS.length} onClick={onComplete} className="rounded-full border border-accent-green/40 bg-accent-green/10 px-5 py-2 text-sm font-semibold text-accent-green disabled:opacity-40">Save the ratio file</button></div></div>;
}

function MarginDiagnosis({ onComplete }: StatementSceneProps) {
  const { statementBrief, saveStatementBrief } = useIFProgress(); const [roe, setRoe] = useState(""); const [gap, setGap] = useState(""); const finish = () => { saveStatementBrief({ ...statementBrief, profitabilityFinding: "Microsoft FY 2025. Operating margin was 45.6%, net margin 36.1% and return on average book equity 33.3%. Borrowings excluding leases were 11.2% of capital. Operating income covered interest expense 53.9 times." }); onComplete(); };
  return <div className="space-y-5"><StatementPanel><div className="ops-caption text-[12px] text-accent-amber">Source concept 3</div><p className="ops-body-strong mt-2 text-lg text-white">Which ratio measures the return generated for common equity investors in the source framework?</p><div className="mt-4 grid gap-3 sm:grid-cols-2"><StatementChoice onClick={() => setRoe("operating")} disabled={roe === "roe"} incorrect={roe === "operating"}>Operating income ÷ total assets</StatementChoice><StatementChoice onClick={() => setRoe("roe")} disabled={roe === "roe"} correct={roe === "roe"}>Net income ÷ shareholders&apos; equity</StatementChoice></div>{roe && <StatementFeedback correct={roe === "roe"}>{roe !== "roe" && "Start with profit left for shareholders. Try another answer. "}Using average book equity, $101,832m ÷ $305,978m = {CASE_RESULTS.returnOnEquity.toFixed(1)}%.</StatementFeedback>}</StatementPanel>{roe === "roe" && <StatementPanel><div className="ops-caption text-[12px] text-accent-amber">Source concept 4</div><p className="ops-body-strong mt-2 text-lg text-white">In general, which pair of costs can cause a large gap between operating margin and net margin?</p><div className="mt-4 space-y-3"><StatementChoice onClick={() => setGap("debt-tax")} disabled={gap === "debt-tax"} correct={gap === "debt-tax"}>Substantial interest expense and a high effective tax rate</StatementChoice><StatementChoice onClick={() => setGap("inventory")} disabled={gap === "debt-tax"} incorrect={gap === "inventory"}>A high inventory balance by itself</StatementChoice><StatementChoice onClick={() => setGap("revenue")} disabled={gap === "debt-tax"} incorrect={gap === "revenue"}>Revenue growth with no change in financing or tax</StatementChoice></div>{gap && <StatementFeedback correct={gap === "debt-tax"}>In Microsoft’s case, the gap includes $21,795m in tax and $4,901m in net other expenses, including interest. Tax explains most of it.{gap !== "debt-tax" && " Try another answer."}</StatementFeedback>}</StatementPanel>}{roe === "roe" && gap === "debt-tax" && <button type="button" onClick={finish} className="rounded-full border border-accent-green/40 bg-accent-green/10 px-5 py-2 text-sm font-semibold text-accent-green">File the profitability lens</button>}</div>;
}
