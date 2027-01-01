"use client";

import FinancialBalanceSheetJourney from "./FinancialBalanceSheetJourney";
import FinancialStatementLessonHero from "./FinancialStatementLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import { IF_4_3_SOURCE_BASIS } from "./shared";

export default function LessonIF_4_3() {
  return (
    <IFLessonLayout sourceBasis={IF_4_3_SOURCE_BASIS}>
      <FinancialStatementLessonHero
        number="4.3"
        title="Recast the Business"
        intro="Microsoft has signed $92.7 billion in leases that have yet to start, mainly for data centers. How much value will those sites create?"
        mission="Separate what the company owns today from what you estimate future projects could add. Then identify who has a claim on that value."
        action="Sort the line items"
        minutes="20–24 minutes"
        artifact="Financial Balance-Sheet Map"
      />
      <FinancialBalanceSheetJourney />
    </IFLessonLayout>
  );
}
