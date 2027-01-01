"use client";

import BalanceSheetJourney from "./BalanceSheetJourney";
import FinancialStatementLessonHero from "./FinancialStatementLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import { IF_4_2_SOURCE_BASIS } from "./shared";

export default function LessonIF_4_2() {
  return (
    <IFLessonLayout sourceBasis={IF_4_2_SOURCE_BASIS}>
      <FinancialStatementLessonHero
        number="4.2"
        title="Read the Balance Sheet"
        intro="Microsoft lists $619 billion of assets. How much is left on the books for shareholders after you subtract its liabilities?"
        mission="Reconcile the two sides of the balance sheet and identify which amounts need a fresh estimate of value."
        action="Check the totals"
        minutes="22–26 minutes"
        artifact="Balance-Sheet X-ray"
      />
      <BalanceSheetJourney />
    </IFLessonLayout>
  );
}
