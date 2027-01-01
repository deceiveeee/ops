"use client";

import FinancialStatementLessonHero from "./FinancialStatementLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import ProfitLeverageJourney from "./ProfitLeverageJourney";
import { IF_4_4_SOURCE_BASIS } from "./shared";

export default function LessonIF_4_4() {
  return (
    <IFLessonLayout sourceBasis={IF_4_4_SOURCE_BASIS}>
      <FinancialStatementLessonHero
        number="4.4"
        title="Read Profit and Leverage"
        intro="For every dollar Microsoft brought in, how much survived operating costs, interest, other expenses and taxes?"
        mission="Calculate margins, return on equity and debt ratios. Explain the gap between operating profit and net profit."
        action="Follow the costs"
        minutes="24–28 minutes"
        artifact="Profit and Leverage Lens"
      />
      <ProfitLeverageJourney />
    </IFLessonLayout>
  );
}
