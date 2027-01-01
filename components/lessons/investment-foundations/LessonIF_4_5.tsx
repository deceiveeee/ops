"use client";

import AnalystAdjustmentsJourney from "./AnalystAdjustmentsJourney";
import FinancialStatementLessonHero from "./FinancialStatementLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import { IF_4_5_SOURCE_BASIS } from "./shared";

export default function LessonIF_4_5() {
  return (
    <IFLessonLayout sourceBasis={IF_4_5_SOURCE_BASIS}>
      <FinancialStatementLessonHero
        number="4.5"
        title="Repair the Investor View"
        intro="Microsoft lists $17.4 billion of operating lease liabilities on a line in its balance sheet. Note 13 puts the total at $22.9 billion. Where is the rest?"
        mission="Find the amount due within a year. Then see how a five-year life for research spending would change the return on capital."
        action="Check the lease"
        minutes="26–30 minutes"
        artifact="Analyst Adjustment Memo"
      />
      <AnalystAdjustmentsJourney />
    </IFLessonLayout>
  );
}
