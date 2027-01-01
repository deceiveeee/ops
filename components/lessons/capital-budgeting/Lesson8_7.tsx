"use client";
import FieldCase from "../field/FieldCase";

import { useState } from "react";
import { ConceptSection, MasteryCheck, type MasteryQuestion, LessonSummary } from "./shared";
import { LessonH1 } from "@/components/lessons/typography";
import { useReportCBComplete } from "@/lib/cb-progress";
import CBLayout from "./CBLayout";
import CapitalAllocationInvestmentMemo from "./CapitalAllocationInvestmentMemo";
import { acquisition, actual, allocate, midpoint, other, plan, restaurant } from "./chipotleModel";

const reports = {
  plan: "https://www.sec.gov/Archives/edgar/data/1058090/000105809025000014/cmg-20241231.htm",
  release: "https://ir.chipotle.com/2025-02-04-CHIPOTLE-ANNOUNCES-FOURTH-QUARTER-AND-FULL-YEAR-2024-RESULTS",
  deal: "https://www.sec.gov/Archives/edgar/data/940944/000119312523133302/d280583dex991.htm",
  outcome: "https://www.sec.gov/Archives/edgar/data/1058090/000105809026000009/cmg-20251231.htm",
};

function Source({ report, label }: { report: keyof typeof reports; label: string }) {
  return <a className="inline-block text-sm underline underline-offset-4" href={reports[report]} target="_blank" rel="noopener noreferrer">{label} ↗</a>;
}

function money(amount: number, digits = 1) {
  const thousands = Math.abs(amount) < 1 && amount !== 0;
  return (amount < 0 ? "−$" : "$") + (Math.abs(amount) * (thousands ? 1000 : 1)).toFixed(digits) + (thousands ? "K" : "M");
}

function Ledger({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="border-t border-current/20">
      {rows.map(([key, value]) => (
        <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 border-b border-current/20 py-3" key={key}>
          <dt>{key}</dt>
          <dd className="font-medium tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Control({ label, value, set, min, max, step = 1, unit = "%" }: {
  label: string; value: number; set: (value: number) => void; min: number; max: number; step?: number; unit?: string;
}) {
  return (
    <label className="block">
      <span className="flex flex-wrap items-baseline justify-between gap-2 font-medium">
        {label}<span className="tabular-nums">{value}{unit}</span>
      </span>
      <input aria-label={label} type="range" value={value} min={min} max={max} step={step}
        aria-valuetext={value + unit} className="block h-10 w-full cursor-pointer accent-current"
        onChange={event => set(event.target.valueAsNumber)} />
    </label>
  );
}

function Decide({ prompt, answers, explanation, correct }: {
  prompt: string; answers: string[]; explanation: string; correct: number;
}) {
  const [selected, choose] = useState<number>();
  return (
    <fieldset className="min-w-0">
      <legend className="font-medium">{prompt}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {answers.map((a, i) => (
          <button type="button" key={a} aria-pressed={selected === i}
            className={"min-h-11 rounded-full border px-4 py-2 text-left text-sm " +
              (selected === i ? "border-current font-semibold underline underline-offset-4" : "border-current/30")}
            onClick={() => choose(i)}>{a}</button>
        ))}
      </div>
      <p role="status" className="mt-3 text-base">
        {selected !== undefined && <>{selected === correct ? "Exactly. " : "Take another look. "}{explanation}</>}
      </p>
    </fieldset>
  );
}

function Darden() {
  const [saving, setSaving] = useState(17.5);
  const [rate, setRate] = useState(10);
  const deal = acquisition(saving, rate);
  return (
    <ConceptSection index="8.7.3" eyebrow="Another restaurant deal · May 2023" title="What did Darden pay for growth?"
      intro="Darden offered $21.50 a share for Ruth’s Hospitality Group, the owner of Ruth’s Chris Steak House. That put the equity at about $715M, 34% above the previous close.">
      <Source report="deal" label="Darden’s offer and estimates · Highlights" />
      <p>
        Darden expected an extra 10–12 cents of diluted earnings per share (EPS) in fiscal 2024, excluding deal and integration costs.
        The deal still had to earn back a premium. Using the old share price as a rough estimate of the business on its own, the extra cost works out to {money(deal.premium)} ($715M minus $715M ÷ 1.34).
      </p>
      <p>
        Darden projected $5M–$10M of first-year savings from combining operations and $15M–$20M in year two. It also expected $55M–$60M of expenses to complete the deal and bring the companies together.
      </p>
      <div className="space-y-5">
        <Control label="Annual savings from year two" value={saving} set={setSaving} min={5} max={65} step={0.5} unit=" million USD" />
        <Control label="Return required on the savings" value={rate} set={setRate} min={5} max={16} />
        <Ledger rows={[
          ["Premium plus after-tax expenses", money(deal.outlay)],
          ["Present value of after-tax savings", money(deal.outlay + deal.npv)],
          ["Net present value from savings alone", money(deal.npv)],
          ["Internal rate of return on the extra outlay", deal.irr.toFixed(1) + "%"],
        ]} />
        <p aria-live="polite">
          {deal.npv >= 0 ? "The savings cover the extra outlay in this model." : "The savings fall short. What else would have to improve to justify the price?"}
        </p>
        <details>
          <summary className="cursor-pointer py-2 font-medium">How Investing Studio models the deal</summary>
          <p className="mt-3">
            Use $7.5M in year one, then your annual figure for years 2–10. Assume a 25% tax on savings and an immediate 25% tax benefit on $57.5M of expenses paid at closing. Discount the annual amounts and subtract the premium and net expenses.
            We hold share count constant and omit sales gains, later savings and other changes. A different stand-alone value changes the premium too.
          </p>
        </details>
      </div>
      <Decide prompt="Which figure would you still need to estimate return on invested capital (ROIC) for the whole acquisition?"
        answers={["Operating profit after tax", "The EPS increase alone"]} correct={0}
        explanation="ROIC compares operating profit after tax with capital invested in the business. This model covers only the extra price and savings. EPS also depends on financing." />
    </ConceptSection>
  );
}

const QUESTIONS: MasteryQuestion[] = [
  {
    id: "q1", type: "single", prompt: "Which figure could you verify as a past result in Chipotle’s 2024 annual report?",
    choices: [{ id: "a", label: "334 openings in 2025" }, { id: "b", label: "About $1.3M net construction and development cost per opening in 2024" }, { id: "c", label: "A 10% required return" }],
    correctId: "b", hint: "The report separates average costs already incurred from next year’s plans. The discount rate was our choice.",
  },
  {
    id: "q2", type: "single", prompt: "How should a local permit delay enter a restaurant valuation?",
    choices: [{ id: "a", label: "Weight the cash flows by the chance and length of a delay" }, { id: "b", label: "Always add five points to the discount rate" }],
    correctId: "a", hint: "Lost trading days change expected cash flows. Use the rate to reflect exposure to broad market risk.",
  },
  {
    id: "q3", type: "single", prompt: "Why can’t the chain’s restaurant margin tell you a new location’s return?",
    choices: [{ id: "a", label: "It already includes every reinvestment cost" }, { id: "b", label: "You need the added cash after tax, upkeep and lost sales elsewhere, as well as the opening cost" }],
    correctId: "b", hint: "A chain-wide margin measures operating profit per dollar of revenue. An investment ties up cash over time.",
  },
  {
    id: "q4", type: "single", prompt: "If the last 15 locations have negative NPV on their own under your assumptions, what follows?",
    choices: [{ id: "a", label: "A positive total justifies every opening" }, { id: "b", label: "Reject all the sites" }, { id: "c", label: "Defer those 15 unless further evidence changes the estimate" }],
    correctId: "c", hint: "Compare the plan with and without that last group. The difference is its marginal value.",
  },
  {
    id: "q5", type: "single", prompt: "Does Darden’s forecast EPS increase establish that the premium was worthwhile?",
    choices: [{ id: "a", label: "No. Compare the discounted additional benefits with the premium and costs" }, { id: "b", label: "Yes. Any EPS increase justifies the premium" }],
    correctId: "a", hint: "The EPS forecast omitted deal expenses. The premium also matters to investors.",
  },
  {
    id: "q6", type: "single", prompt: "If your estimate of value was below Chipotle’s $59.83 average repurchase price, who benefited from that difference?",
    choices: [{ id: "a", label: "Shareholders who kept their shares" }, { id: "b", label: "Those selling shares to the company" }],
    correctId: "b", hint: "Sellers would receive more than your estimated value. The continuing owners bear the overpayment.",
  },
  {
    id: "q7", type: "single", prompt: "Which reading fits Chipotle’s 2025 results?",
    choices: [{ id: "a", label: "It hit the company-owned opening range while transactions at comparable restaurants fell" }, { id: "b", label: "More openings prove every new location earned its required return" }],
    correctId: "a", hint: "The filing reports 334 company-owned openings and a 2.9% transaction decline at comparable locations. Site-level cash returns remain unknown.",
  },
];

export default function Lesson8_7() {
  const report = useReportCBComplete("sensitivity-and-scenario-analysis");
  const [margin, setMargin] = useState(9);
  const [extra, setExtra] = useState(6);
  const [rate, setRate] = useState(10);
  const [value, setValue] = useState(actual.price);
  const [count, setCount] = useState(midpoint);
  const [reserve, setReserve] = useState(100);
  const [reveal, setReveal] = useState(false);

  const base = restaurant(margin, rate);
  const last = restaurant(extra, rate);
  const budget = allocate(count, reserve);
  const perShare = value - actual.price;
  const included = Math.min(plan.low, count);
  const extraCount = count - included;
  const added = included * base.npv + extraCount * last.npv;
  const avoided = Math.max(0, -base.npv) * (plan.low - included)
    + Math.max(0, -last.npv) * (midpoint - plan.low - extraCount);

  return (
    <CBLayout>
      <LessonH1 index="8.7" eyebrow="Capital allocation · Chipotle">Would you open the next Chipotle?</LessonH1>
      <FieldCase name="stores" />
      <div className="ops-body mt-5 space-y-5 text-[17px] leading-relaxed">
        <p>A second restaurant down the road could shorten your lunch line. It could also move the same customers between two stores. How much new cash would the second location have to bring in?</p>
        <p>In early 2025, Chipotle aimed to open 315–345 company-owned restaurants that year. Start with the plan available then. Later you’ll get to check what happened.</p>
        <Decide prompt="The range appears in Chipotle’s 2024 annual report. What does it tell you?"
          answers={["How many restaurants opened in 2024", "What management expected for 2025"]} correct={1}
          explanation="The report combines past results with forecasts. In 2024 Chipotle actually opened 304 company-owned restaurants." />
        <Source report="plan" label="Chipotle 2024 annual report · Item 7" />
      </div>

      <ConceptSection index="8.7.1" eyebrow="Follow the cash" title="What can the company afford?"
        intro="In 2024, operations generated $2,105.1M in cash. Chipotle spent $593.6M on property, equipment and improvements. That left about $1,511.5M before other investing and financing activity.">
        <Ledger rows={[
          ["2025 spending plan", "$683.7M"],
          ["New restaurants before landlord payments", "$502.7M"],
          ["Existing restaurants", "$149.0M"],
          ["Other projects by subtraction", money(other)],
        ]} />
        <p>
          The plan covers long-term investments. Existing stores need equipment, remodels and technology. Some protect today’s sales, others may raise them. Routine repairs run through expenses separately.
        </p>
        <Decide prompt="Could the team use spare cash to repay Chipotle’s revolving credit line at year-end 2024?"
          answers={["Yes, the full credit limit", "No, the balance was zero"]} correct={1}
          explanation="A line of credit lets a company borrow up to a limit. Chipotle had drawn nothing. Paying down borrowed money can save interest, while keeping cash helps cover rent and supplier bills." />
      </ConceptSection>

      <ConceptSection index="8.7.2" eyebrow="Model one restaurant" title="How much of each sale stays?"
        intro="In 2024 Chipotle spent about $1.5M per new restaurant on construction and development. Landlords paid back about $200K, leaving $1.3M. Established locations averaged $3.213M in annual food and drink sales.">
        <p>
          That sales average covers restaurants open at least 12 full months. The chain’s 26.7% restaurant operating margin uses total revenue and excludes costs such as corporate overhead and depreciation.
          A new location may need time to fill tables. Estimate what it adds after taxes, upkeep, extra overhead and business lost at neighboring stores.
        </p>
        <Source report="release" label="2024 results · Restaurant margin and exclusions" />
        <p>
          For this Investing Studio exercise, use the established sales average from day one. Start with 9¢ of extra cash per dollar sold. That gives about $289K each year. Assume ten equal year-end payments and no resale value. These inputs are yours to test.
        </p>
        <div className="space-y-4">
          <Control label="Extra cash as a share of sales" min={2} max={16} value={margin} step={0.5} set={setMargin} />
          <Control label="Annual return required for this risk" min={5} max={16} value={rate} set={setRate} />
          <Ledger rows={[
            ["Annual cash added", money(base.cash)],
            ["Net present value (NPV)", money(base.npv)],
            ["Internal rate of return (IRR)", base.irr.toFixed(1) + "%"],
            ["Simple payback", base.payback > 10 ? "Beyond the model" : base.payback.toFixed(1) + " years"],
          ]} />
          <details>
            <summary className="cursor-pointer py-2 font-medium">Trace the calculation</summary>
            <p className="mt-2">
              Discount each year’s cash by dividing it by (1 + required return) raised to that year’s number. The ten payments are worth {money(base.npv + actual.netCost)} today. Subtract the $1.3M opening cost to get NPV. IRR is the rate that brings NPV to zero. Simple payback divides cost by annual cash, ignoring timing.
            </p>
          </details>
        </div>
        <Decide prompt="If a permit runs late, the store can lose weeks of sales. Where would you model that?"
          answers={["Expected cash flows", "A higher discount rate for every store"]} correct={0}
          explanation="Weight the possible opening dates by their likelihood and adjust cash flows. The rate reflects risk tied to broader market conditions, such as spending falling across the economy." />
        <p>
          The middle of management’s range is 330. For practice, give the first 315 sites the economics above. The last 15 may take more sales from existing restaurants. This split is our assumption. Chipotle published no rankings here.
        </p>
        <div className="space-y-4">
          <Control label="Extra cash margin for the last 15" min={2} max={16} step={0.5} value={extra} set={setExtra} />
          <Ledger rows={[
            ["NPV of first 315", money(base.npv * plan.low)],
            ["NPV of last 15", money(last.npv * 15)],
            ["NPV of all 330", money(base.npv * plan.low + last.npv * 15)],
          ]} />
          <p aria-live="polite">
            {last.npv < 0 ? "Dropping the last 15 improves the plan by " + money(-last.npv * 15) + "." : "Adding the last 15 increases value by " + money(last.npv * 15) + "."}
            {" "}That change is the marginal value. Compare each group separately.
          </p>
        </div>
      </ConceptSection>

      <Darden />

      <ConceptSection index="8.7.4" eyebrow="Back to Chipotle" title="Would you buy back shares?"
        intro="In the last quarter of 2024, Chipotle bought back $331.3M of shares at an average of $59.83 each. A buyback spends company cash to purchase shares from their owners.">
        <Source report="release" label="Chipotle’s quarterly repurchases" />
        <p>
          Start by valuing a share at the price paid. Move your estimate. For each dollar paid above that estimate, a dollar goes to sellers at the remaining owners’ expense. Buying below value reverses the transfer.
        </p>
        <Control label="Your estimate of value per share" min={35} max={85} step={0.01} unit=" USD" value={value} set={setValue} />
        <Ledger rows={[
          ["Estimated shares bought back", (actual.buyback / actual.price).toFixed(2) + " million"],
          ["Estimated transfer to continuing owners", money(actual.buyback * perShare / actual.price)],
        ]} />
        <p>Compare that use of cash with the value of another restaurant or a bigger cash cushion. These are estimates at the time of purchase. We ignore fees and taxes on buybacks.</p>
      </ConceptSection>

      <ConceptSection index="8.7.5" eyebrow="Your decision" title="Rework the $683.7M plan"
        intro="Keep the existing-store and other projects intact. Start at 330 openings and try delaying 15. Keep the unspent cash or test a buyback at the prior quarter’s average price.">
        <div className="space-y-4">
          <Control label="Openings you would fund" min={0} max={midpoint} step={5} unit=" stores" value={count} set={setCount} />
          <Control label="Share of released cash to keep" min={0} max={100} step={5} value={reserve} set={setReserve} />
          <Ledger rows={[
            ["Existing restaurants and other projects", money(plan.existing + other)],
            ["New construction", money(budget.newBuild)],
            ["Cash retained", money(budget.reserve)],
            ["Repurchases", money(budget.buyback)],
            ["Total assigned", money(plan.total)],
          ]} />
          <Ledger rows={[
            ["NPV of funded sites", money(added)],
            ["Losses avoided by skipping negative-NPV sites", money(avoided)],
            ["Estimated transfer from repurchases", money(budget.buyback * perShare / actual.price)],
          ]} />
          <p>
            Keep the three results separate. Avoiding a loss improves the decision compared with funding everything. Adding that amount to the chosen sites’ NPV would count the benefit twice.
          </p>
          <details>
            <summary className="cursor-pointer py-2 font-medium">Compare one possible decision</summary>
            <p className="mt-2">
              With 9% and 6% cash margins and a 10% required return, fund 315 and keep the released {money(allocate(315, 100).reserve)} available. At $59.83 per share of estimated value, repurchasing at the same price gives continuing owners no immediate transfer.
            </p>
            <p className="mt-3">
              Our exercise scales the gross $502.7M budget evenly over 330 sites and funds the first group first. A real construction budget can span several years. The earlier store model uses net cost after landlord payments. The buyback and retained cash sit outside capital spending.
            </p>
          </details>
        </div>
      </ConceptSection>

      <ConceptSection index="8.7.6" eyebrow="One year later" title="Did customers keep coming?"
        intro="Chipotle expected low to mid-single-digit growth in sales at comparable restaurants, locations open for at least 13 full calendar months. Decide what you would check before reading the results.">
        <Decide prompt="Which line best tests whether people placed more orders at comparable restaurants?"
          answers={["Total company revenue", "Change in transactions"]} correct={1}
          explanation="Total revenue can grow because of openings or higher prices. Transactions tell you how often people ordered." />
        <button type="button" aria-expanded={reveal} aria-controls="chipotle-2025"
          className="min-h-11 rounded-full border border-current px-5 py-2 text-sm font-medium"
          onClick={() => setReveal(!reveal)}>{reveal ? "Hide 2025 results" : "Open the 2025 results"}</button>
        <div id="chipotle-2025" hidden={!reveal} className="space-y-5">
          <Ledger rows={[
            ["Company-owned openings vs. 315–345 planned", "334"],
            ["Capital spending vs. $683.7M planned", "$666.3M"],
            ["Comparable sales growth", "−1.7%"],
            ["Transactions at comparable locations", "−2.9%"],
            ["Average amount spent per order", "+1.2%"],
          ]} />
          <Source report="outcome" label="Chipotle 2025 annual report · Item 7" />
          <Decide prompt="Where would you revise your confidence in management’s plan first?"
            answers={["Ability to open enough locations", "Expectations for customer demand"]} correct={1}
            explanation="Openings landed inside the range. Fewer orders outweighed higher spending per order. The figures leave the cause of that drop and the cash return on new stores unresolved." />
          <p>
            A store can create value and the share price can still fall if investors expected even more. To judge the market surprise, look for dated investor estimates from before the results. The company’s own forecast gives us one benchmark.
          </p>
        </div>
      </ConceptSection>

      <ConceptSection index="8.7.7" eyebrow="Your investment memo" title="What would change your mind?"
        intro="Compare your funding decision with the 2025 results above. Write at least five short answers for a self-review. Your notes stay on this page until you leave or reload it.">
        <CapitalAllocationInvestmentMemo />
      </ConceptSection>

      <ConceptSection index="8.7.8" eyebrow="Review" title="Seven decisions from the filings">
        <MasteryCheck passCount={5} onComplete={() => report()}
          continueLabel="Continue to Lesson 8.8" continueHref="/lessons/real-options-intuition" questions={QUESTIONS} />
        <LessonSummary points={[
          "Separate reported numbers, management forecasts and your assumptions.",
          "Compare what changes when you add the next store, including sales lost at other locations.",
          "Test the price of a deal or buyback against the extra benefits owners can expect.",
          "Compare the original plan with later results using the same dates and definitions.",
        ]} continueLabel="Continue to Lesson 8.8" continueHref="/lessons/real-options-intuition" />
        <p className="text-sm">
          Investing Studio developed this independent exercise for the capital budgeting module. Company figures come from the linked filings and releases. The models reflect your assumptions and simplify timing and taxes. The module draws on MIT OpenCourseWare, Finance Theory I, Fall 2008.
        </p>
      </ConceptSection>
    </CBLayout>
  );
}
