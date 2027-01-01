# Investing Studio course applications

These are original Investing Studio applications within the existing lessons. The lecture sequence and the linked source editions in the existing audits remain unchanged. The photographs illustrate a location or people. A photograph does not represent a dated financial event. Files and reuse terms are listed in components/lessons/field/photographs.ts. Each displayed photo links to its own Commons page and terms.

## What the learner checks

| Lesson | Evidence and prerequisites | Application and assessment boundary |
| --- | --- | --- |
| Finance 1 and 2 | A purchase, a balance at a date and a cash payment. Starbucks FY24 10-K, Seasonality. Apple FY26 10-K, Item 8. | Distinguish card loads from redemptions. Classify statement rows using $ millions. Apple assets less cash is a computed grouping. |
| Fixed income | US Treasury auction result, 2024-08-07. Apple May 2023 and May 2025 offering documents. | Read rates and repayment dates. Holding size and stripped-down discounting assumptions belong to the exercise. See real-risk-bonds.md. |
| Equities | Microsoft FY25, Meta 2024 and 2025, Apple FY26. Source links in each exercise. | Introduce equity as assets less liabilities. Check EPS and declared dividends. Derive dividends and value under editable assumptions. The Apple case holds share count fixed for the model and tests this limitation against $86,390m of repurchases. |
| Risk, portfolios and CAPM | SEC N-PORT item B.5 for VTI, VOO and VXUS, dates and share classes in lib/studio-project/data/fund-total-returns.json. US industry and market research series below. | Build returns from weights. Compute standard deviation and beta. Keep the 2026 replay separate from the 2025 estimates. The industry portfolio has no individual manager to credit. |
| Capital budgeting | Chipotle 2024 and 2025 filings, Darden acquisition materials. See real-chipotle.md. | Start with published costs. Margin, required return, timing, demand shifts and incremental store economics are decisions to test. |
| Market efficiency | Issuer guidance and subsequent results for NVIDIA and AMD. Berkshire’s 2013 shareholder letter. | Compare results to management guidance separately from investor expectations. Interpret the trustee instructions in their original context. |
| Investment Foundations | Existing source audits for Damodaran sessions, dated issuer/fund links and real-risk-bonds.md. Microsoft FY25 statements, notes 1, 3 and 13, earlier R&D series from FY22. | Check an actual bond contract, compare exposure in two quarters, trace balance sheet claims, profit, cash flow and changes in cash. Analyst adjustments and the dollar amount in a personal plan belong to the learner. |

## Historical return calculations

[Kenneth French Data Library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html), October 2026 CRSP vintage. Use the percentage columns as supplied.

- For one-day historical VaR, add RF to Mkt-RF for the first 100 trading days of 2025. Scale each loss to $10,000, order gains to losses and take ranks 95 through 100. The tail in dollars is 219, 238, 288, 353, 512, 591. The dates are displayed alongside the ranks. This exercise uses the nearest-rank convention.
- Use the first monthly value-weighted table in 10 Industry Portfolios. Join to Fama/French 3 Factors on month, 201601 through 202512 inclusive. Regress industry minus RF on a constant and Mkt-RF. The last 120, 60 and 24 months produce HiTec slopes 1.1015, 1.1902 and 1.2546 with ordinary least-squares standard errors 0.0472, 0.0730 and 0.1626. Multiply standard deviations by the square root of 12. Utilities, HiTec and consumer durables have rounded slopes 0.52, 1.10 and 1.78. The weighted beta is 1.038 at 40/35/25.
- HiTec arithmetic mean times 12 is 22.107%. The similarly annualized RF and market premium are 2.09% and 12.979%. One-factor annualized intercept 5.7207%. Adding SMB and HML produces loadings −0.1153 and −0.4078 and an annualized intercept of 4.9839%. Rounded worksheet inputs yield a 16.39% benchmark and 5.72 percentage point gap.
- Apple FY26 operating cash less capital spending is 145,097 minus 9,041, or 136,056 million dollars. Microsoft FY25 operating cash less additions to property and equipment is 136,162 minus 64,551, or 71,611 million. Neither subtotal is the year’s change in cash.

## Local checks

Run the case tests, the course motion, first-tap and workbench Playwright specifications, the lesson and portfolio-workbench Vitest suites, TypeScript and ESLint. A page-load check does not establish completion of all paths or a fresh audit of all underlying lecture editions. Keep the changes local until the user explicitly requests publication.
