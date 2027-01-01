// Microsoft FY 2025, in USD millions. Sources and modeling conventions:
// https://www.microsoft.com/investor/reports/ar25/index.html (statements and Notes 1, 3, 13)
// https://www.microsoft.com/investor/reports/ar22/index.html (FY 2020–22 R&D)
export type StatementRow = {
  label: string;
  amount: number;
  section: string;
};

export const ASSET_ROWS: StatementRow[] = [
  { label: "Cash and equivalents", amount: 30242, section: "Current asset" },
  { label: "Short-term investments", amount: 64323, section: "Current asset" },
  { label: "Receivables, net", amount: 69905, section: "Current asset" },
  { label: "Inventory", amount: 938, section: "Current asset" },
  { label: "Other current assets", amount: 25723, section: "Current asset" },
  { label: "Property and equipment, net", amount: 204966, section: "Long-lived asset" },
  { label: "Operating lease rights", amount: 24823, section: "Long-lived asset" },
  { label: "Goodwill", amount: 119509, section: "Intangible asset" },
  { label: "Other long-term assets incl. investments and intangibles", amount: 15405 + 22604 + 40565, section: "Long-lived asset" },
];

export const CLAIM_ROWS: StatementRow[] = [
  { label: "Accounts payable", amount: 27724, section: "Operating liability" },
  { label: "Debt excluding leases", amount: 2999 + 40152, section: "Debt claim" },
  { label: "Operating lease liabilities", amount: 5424 + 17437, section: "Contractual claim" },
  { label: "Finance lease liabilities", amount: 3172 + 43000, section: "Contractual claim" },
  { label: "Remaining liabilities", amount: 135616, section: "Other claim" },
  { label: "Shareholders' equity", amount: 343479, section: "Residual claim" },
];

export const INCOME_ROWS: StatementRow[] = [
  { label: "Revenue", amount: 281724, section: "Revenue" },
  { label: "Cost of revenue", amount: -87831, section: "Operating expense" },
  { label: "R&D expense", amount: -32488, section: "Operating expense" },
  { label: "Sales and marketing", amount: -25654, section: "Operating expense" },
  { label: "Administration", amount: -7223, section: "Operating expense" },
  { label: "Operating income", amount: 128528, section: "Operating profit" },
  { label: "Interest expense", amount: -2385, section: "Financing expense" },
  { label: "Other net expenses excluding interest expense", amount: -4901 + 2385, section: "Other" },
  { label: "Tax expense", amount: -21795, section: "Tax" },
  { label: "Net income", amount: 101832, section: "Profit to common equity" },
];

export const CASH_ROWS: StatementRow[] = [
  { label: "Net income", amount: 101832, section: "Operating" },
  { label: "Depreciation, amortization and related adjustments", amount: 34153, section: "Operating" },
  { label: "Stock-based pay", amount: 11974, section: "Operating" },
  { label: "Receivables", amount: -10581, section: "Operating" },
  { label: "Inventory", amount: 309, section: "Operating" },
  { label: "Payables", amount: 569, section: "Operating" },
  { label: "Remaining operating adjustments", amount: -2094, section: "Operating" },
  { label: "Property and equipment", amount: -64551, section: "Investing" },
  { label: "Acquisitions and purchases of intangible and other assets, net", amount: -5978, section: "Investing" },
  { label: "Investment purchases, sales, maturities and other items", amount: -29775 + 9309 + 16079 + 2317, section: "Investing" },
  { label: "Debt due in 90 days or less, net", amount: -5746, section: "Financing" },
  { label: "Other debt repayment", amount: -3216, section: "Financing" },
  { label: "Shares issued", amount: 2056, section: "Financing" },
  { label: "Buybacks", amount: -18420, section: "Financing" },
  { label: "Dividends", amount: -24082, section: "Financing" },
  { label: "Other financing", amount: -2291, section: "Financing" },
];

// Five-year straight-line model. The 2020 spending is fully amortized at
// year-end but contributes the last fifth of its expense to 2025 amortization.
export const R_AND_D_HISTORY = [32488, 29510, 27195, 24512, 20716, 19269].map(
  (expense, age) => ({ age, expense, label: String(2025 - age), unamortized: (5 - age) / 5 }),
);

const sum = (section: string) => CASH_ROWS.reduce((total, row) =>
  row.section === section ? total + row.amount : total, 0);
const researchAsset = R_AND_D_HISTORY.reduce((s, r) => s + r.expense * r.unamortized, 0);
const researchAmortization = R_AND_D_HISTORY.slice(1).reduce((s, r) => s + r.expense, 0) / 5;
const adjustedOperatingIncome = 128528 + 32488 - researchAmortization;
const capital = 343479 + 43151 + 46172 - 94565;
const afterTax = 1 - 21795 / 123627;
const cfo = sum("Operating");
const cfi = sum("Investing");
const cff = sum("Financing");

export const CASE_RESULTS = {
  totalAssets: 619003,
  totalLiabilities: 275524,
  equity: 343479,
  operatingMargin: 100 * 128528 / 281724,
  netMargin: 100 * 101832 / 281724,
  returnOnEquity: 100 * 101832 / ((343479 + 268477) / 2),
  debtToCapital: 100 * 43151 / (43151 + 343479),
  debtToCapitalWithLeases: 100 * (43151 + 46172 + 22861) / (43151 + 46172 + 22861 + 343479),
  interestCoverage: 128528 / 2385,
  leasePresentValue: 25481 - 2620,
  researchAsset,
  researchAmortization,
  adjustedOperatingIncome,
  baseReturnOnCapital: Number((100 * 128528 * afterTax / capital).toFixed(1)),
  adjustedReturnOnCapital: Number((100 * adjustedOperatingIncome * afterTax / (capital + researchAsset)).toFixed(1)),
  cfo, cfi, cff,
  cashChange: cfo + cfi + cff + 63,
  fcfe: cfo - 64551 - 5746 - 3216 - 2283,
  fcff: Math.round(cfo - 64551 + 2385 * afterTax),
} as const;

export function money(value: number) {
  const sign = value < 0 ? "−" : "";
  return sign + "$" + Math.abs(value).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "m";
}
