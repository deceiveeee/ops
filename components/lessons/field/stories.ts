export const stories = {
  "redeem": {
    "photo": "starbucks",
    "tag": "Starbucks · 2024",
    "title": "When does a gift card become a sale?",
    "body": "You load money onto a Starbucks Card on Friday. On Monday you spend it all on coffee. When does Starbucks record the drink revenue?",
    "answers": [
      "Friday",
      "Monday"
    ],
    "right": 1,
    "explanation": "Cash arrives on Friday. Starbucks still owes you a drink, so it records an obligation. On Monday the drink crosses the counter and the sale counts. See “Seasonality” in the filing.",
    "source": "https://www.sec.gov/Archives/edgar/data/829224/000082922424000057/sbux-20240929.htm",
    "read": "Read the report"
  },
  "books": {
    "photo": "apple",
    "tag": "Apple · 2026",
    "title": "What does the store own?",
    "body": "Apple reported $52.08 billion of property, plant and equipment, including assets beyond its stores. Which question does that figure help answer?",
    "answers": [
      "What did Apple own?",
      "What did it earn?"
    ],
    "right": 0,
    "explanation": "The figure is a balance on September 26. Sales cover the entire year. Look for both kinds of numbers in the statements below.",
    "source": "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm",
    "read": "Read the report"
  },
  "membership": {
    "photo": "costco",
    "tag": "Costco · 2024",
    "title": "One swipe, a year of access.",
    "body": "A US Gold Star membership rose to $65 a year on September 1, 2024. What happens when a shopper pays the annual fee in full?",
    "answers": [
      "All $65 is revenue today",
      "Revenue builds over the year"
    ],
    "right": 1,
    "explanation": "Costco gets the cash up front and records fee revenue over the membership period. For a full month that works out to about $5.42. Check “Membership Fees” in the report.",
    "source": "https://www.sec.gov/Archives/edgar/data/909832/000090983224000049/cost-20240901.htm",
    "read": "Read the report"
  },
  "deferred": {
    "photo": "treasury",
    "tag": "US Treasury · August 7, 2024",
    "title": "Why did $100 cost $99.30?",
    "body": "The Treasury sold a ten-year note paying 3.875% a year. Buyers at auction required a yield of 3.960%. At that price, was the note above or below the $100 it promises at maturity?",
    "answers": [
      "Above $100",
      "Below $100"
    ],
    "right": 1,
    "explanation": "The auction price was $99.303721 per $100. Paying a little less up front lifts the return above the interest rate printed on the note.",
    "source": "https://www.treasurydirect.gov/instit/annceresult/press/preanre/2024/R_20240807_2.pdf",
    "read": "Open the auction result"
  },
  "coupon": {
    "photo": "apple",
    "tag": "Apple · May 2023",
    "title": "Lend money to Apple.",
    "body": "Apple’s 2028 notes pay 4% a year in two equal payments. The smallest holding was $2,000. What does one regular payment come to?",
    "answers": [
      "$40",
      "$80"
    ],
    "right": 0,
    "explanation": "The full year pays $80. Each six-month payment is $40. The dates and denominations are in the prospectus.",
    "source": "https://www.sec.gov/Archives/edgar/data/320193/000114036123023700/ny20007635x3_424b2.htm",
    "read": "Open the prospectus"
  },
  "buybacks": {
    "photo": "apple",
    "tag": "Apple · 2026",
    "title": "Where did the cash go?",
    "body": "Apple paid $15.72 billion in dividends and equivalents. It also spent $86.39 billion buying back shares. Which payment reaches a shareholder who keeps every share?",
    "answers": [
      "Dividends",
      "Buyback proceeds"
    ],
    "right": 0,
    "explanation": "Cash dividends go to eligible holders. Repurchase money goes to sellers. A dividend-only model needs a way to account for what happens to the share count.",
    "source": "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm",
    "read": "Read the report"
  },
  "drawdown": {
    "photo": "floor",
    "tag": "US stocks · April 4, 2025",
    "title": "One day at the market.",
    "body": "The broad US equity market lost 5.91% that Friday. Take a $10,000 position at the previous close. How much value disappeared?",
    "answers": [
      "$59.10",
      "$591"
    ],
    "right": 1,
    "explanation": "Multiply $10,000 by 0.0591. You would have $9,409 left before costs. The observation comes from the daily market excess return plus the risk-free rate.",
    "source": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
    "read": "Check the daily factors"
  },
  "mix": {
    "photo": "berkshire",
    "tag": "Berkshire Hathaway · 2013",
    "title": "A letter to a trustee.",
    "body": "For his wife’s trust, Warren Buffett proposed 90% in a low-cost S&P 500 index fund and 10% in short-term government bonds. On a $1,000 scale, how much would go into bonds?",
    "answers": [
      "$100",
      "$900"
    ],
    "right": 0,
    "explanation": "Ten cents of every dollar goes into bonds. These were instructions for one family. Your spending date and cash needs can be very different.",
    "source": "https://www.berkshirehathaway.com/letters/2013ltr.pdf",
    "read": "Read the shareholder letter"
  },
  "sector": {
    "photo": "floor",
    "tag": "US technology · 2016–2025",
    "title": "How far back would you look?",
    "body": "You have ten years of monthly data. Keep only the latest two years. How many observations are left to estimate the link between tech stocks and the market?",
    "answers": [
      "24",
      "120"
    ],
    "right": 0,
    "explanation": "Two years give you 24 observations. Look for the uncertainty range in the window explorer and check what happens when you put the other 96 months back.",
    "source": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
    "read": "Open the research data"
  },
  "stores": {
    "photo": "chipotle",
    "tag": "Chipotle · 2024",
    "title": "Would you build a pickup lane?",
    "body": "Chipotle opened 304 company-owned restaurants in 2024. Of those, 257 included a Chipotlane for digital orders. What can you conclude from those counts?",
    "answers": [
      "About 85% had one",
      "Each one made a profit"
    ],
    "right": 0,
    "explanation": "257 divided by 304 gives 84.5%. To judge profitability you still need the extra cash a lane brings in and what it costs to build and run.",
    "source": "https://ir.chipotle.com/2025-02-04-CHIPOTLE-ANNOUNCES-FOURTH-QUARTER-AND-FULL-YEAR-2024-RESULTS",
    "read": "Check the opening figures"
  },
  "stream": {
    "photo": "netflix",
    "tag": "Netflix · 2024",
    "title": "A show costs money before you watch it.",
    "body": "Netflix added $16.22 billion of content assets in 2024. It counted $15.30 billion of content cost as an expense through a process called amortization. Which number measures the expense spread across titles that year?",
    "answers": [
      "$16.22 billion",
      "$15.30 billion"
    ],
    "right": 1,
    "explanation": "The cost of a title is spread over the time viewers are expected to watch it. Additions measure new assets. Cash paid also depends on payment dates. See page 53 of the PDF.",
    "source": "https://www.sec.gov/Archives/edgar/data/1065280/000119312525084431/d914423dars.pdf",
    "read": "Read the cash flow statement"
  },
  "cash": {
    "photo": "microsoft",
    "tag": "Microsoft · 2025",
    "title": "How much cash was left?",
    "body": "Microsoft generated $136.162 billion in cash from operations and spent $64.551 billion on property and equipment. Subtract the second number from the first.",
    "answers": [
      "$71.611 billion",
      "$200.713 billion"
    ],
    "right": 0,
    "explanation": "That leaves $71.611 billion before acquisitions, financing and other cash movements. Check the two rows in the cash flow statement.",
    "source": "https://www.microsoft.com/investor/reports/ar25/index.html",
    "read": "Read the report"
  },
  "balance": {
    "photo": "microsoft",
    "tag": "Microsoft · June 30, 2025",
    "title": "What sits behind the sales figure?",
    "body": "Microsoft recorded $281.724 billion of revenue for fiscal 2025. Its assets totaled $619.003 billion on June 30. Which figure describes a full year of activity?",
    "answers": [
      "Revenue",
      "Assets"
    ],
    "right": 0,
    "explanation": "Revenue adds up sales over time. Assets show what the company controlled on the closing date. Keep those two time frames in mind as you read the statements.",
    "source": "https://www.microsoft.com/investor/reports/ar25/index.html",
    "read": "Read the report"
  },
  "funds": {
    "photo": "floor",
    "tag": "Vanguard · August 2025",
    "title": "Is the winner right for your goal?",
    "body": "VXUS gained 4.18% that month. It invests outside the United States. You want to track the US stock market. Would switching everything to VXUS still meet that goal?",
    "answers": [
      "Yes",
      "No"
    ],
    "right": 1,
    "explanation": "A stronger month does not change what the fund owns. Look at the holdings before using last month’s winner to replace a US fund.",
    "source": "https://www.sec.gov/Archives/edgar/data/736054/000073605425000149/primary_doc.xml",
    "read": "Inspect the SEC filing"
  },
  "timing": {
    "photo": "starbucks",
    "tag": "Starbucks · 2024",
    "title": "Who gets to use the money first?",
    "body": "Starbucks receives your card balance when you load it and serves the coffee later. Suppose you wait a month. During that month, who already has the cash?",
    "answers": [
      "You",
      "Starbucks"
    ],
    "right": 1,
    "explanation": "The company has the cash and owes you the order. Look for “Stored Value Cards” in the report. When you compare two payments, mark the date cash actually changes hands.",
    "source": "https://www.sec.gov/Archives/edgar/data/829224/000082922424000057/sbux-20240929.htm",
    "read": "Read the report"
  },
  "term": {
    "photo": "treasury",
    "tag": "US Treasury · August 2024",
    "title": "Would you have to sell early?",
    "body": "This Treasury note matures on August 15, 2034. You need the money for tuition in 2030. Could you simply wait for the note to repay the principal?",
    "answers": [
      "Yes",
      "No"
    ],
    "right": 1,
    "explanation": "Your bill arrives four years before the repayment date. If you sell the note early, you have to accept the price available at that time.",
    "source": "https://www.treasurydirect.gov/instit/annceresult/press/preanre/2024/R_20240807_2.pdf",
    "read": "Check the maturity date"
  },
  "claim": {
    "photo": "microsoft",
    "tag": "Microsoft · June 30, 2025",
    "title": "What belongs to the owners?",
    "body": "Microsoft reported $619.003 billion in assets and $275.524 billion in liabilities. Subtract the claims against those assets. What was left on the books for shareholders?",
    "answers": [
      "$343.479 billion",
      "$619.003 billion"
    ],
    "right": 0,
    "explanation": "That difference is the equity on the balance sheet. It answers an accounting question. Investors trading the stock can place a different value on it.",
    "source": "https://www.microsoft.com/investor/reports/ar25/index.html",
    "read": "Read the report"
  },
  "debt": {
    "photo": "apple",
    "tag": "Apple · May 2023",
    "title": "Do lenders get a raise?",
    "body": "Apple sold notes with a fixed 4% coupon. Suppose Apple doubles its profit before the notes mature. What happens to the promised rate?",
    "answers": [
      "It stays at 4%",
      "It rises to 8%"
    ],
    "right": 0,
    "explanation": "The contract fixes the interest payment. Whether Apple makes each payment is a different question. Look up the 2028 notes in the prospectus.",
    "source": "https://www.sec.gov/Archives/edgar/data/320193/000114036123023700/ny20007635x3_424b2.htm",
    "read": "Read the terms"
  },
  "scale": {
    "photo": "apple",
    "tag": "Apple · 2026",
    "title": "Where did each $100 go?",
    "body": "Apple reported $478.834 billion in sales and $132.175 billion in net income. How much profit did it earn per $100 of sales?",
    "answers": [
      "About $28",
      "About $72"
    ],
    "right": 0,
    "explanation": "Dividing profit by sales gives 27.6 cents per dollar. Follow the money through costs and tax below. Earnings can stay in the business or go back to owners.",
    "source": "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm",
    "read": "Read the report"
  },
  "benchmark": {
    "photo": "berkshire",
    "tag": "Berkshire Hathaway · 2013",
    "title": "Which number is a market return?",
    "body": "Buffett opened his letter with two numbers. Berkshire’s book value per share rose 18.2%. The S&P 500 gained 32.4% including dividends. Could you use those figures alone to calculate how much a Berkshire shareholder earned on the stock?",
    "answers": [
      "Yes",
      "No"
    ],
    "right": 1,
    "explanation": "Book value comes from the accounts. You would need the stock’s purchase and sale prices to measure the shareholder’s return. Check the column headings on the first page.",
    "source": "https://www.berkshirehathaway.com/letters/2013ltr.pdf",
    "read": "Compare the two headings"
  },
  "holdings": {
    "photo": "berkshire",
    "tag": "Berkshire Hathaway · 2024",
    "title": "What was actually in the portfolio?",
    "body": "Look at the March filing. Berkshire reported shares of Apple, Coca-Cola, American Express and Bank of America. Can you conclude each made up a quarter of its holdings?",
    "answers": [
      "Yes",
      "No"
    ],
    "right": 1,
    "explanation": "A name on a list tells you nothing about its weight. Check the market values in column 4. The exercise below gives four stocks equal weights so you can isolate the effect of combining them.",
    "source": "https://www.sec.gov/Archives/edgar/data/1067983/000095012324005622/xslForm13F_X02/32398.xml",
    "read": "Inspect the holdings"
  },
  "weights": {
    "photo": "berkshire",
    "tag": "Berkshire Hathaway · 2013",
    "title": "How much is in stocks now?",
    "body": "Start with the 90% stock and 10% bond split in Buffett’s letter. For practice, start at $100, let the stocks gain 10% and leave the bonds unchanged. How much is the portfolio worth now?",
    "answers": [
      "$109",
      "$110"
    ],
    "right": 0,
    "explanation": "The $90 in stocks grew to $99. Add the $10 in bonds. Stocks now represent $99 out of $109, or 90.8%. The starting rule came from the letter. The return is your test input.",
    "source": "https://www.berkshirehathaway.com/letters/2013ltr.pdf",
    "read": "Read the allocation instructions"
  }
} as const;
