"use client";
import FieldCase from "../field/FieldCase";

import CashFlowInvestorJourney from "./CashFlowInvestorJourney";
import FinancialStatementLessonHero from "./FinancialStatementLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import { IF_4_6_SOURCE_BASIS } from "./shared";

export default function LessonIF_4_6() {
  return (
    <IFLessonLayout sourceBasis={IF_4_6_SOURCE_BASIS}>
      <FinancialStatementLessonHero
        number="4.6"
        title="Trace Cash to the Investor"
        intro="Microsoft generated $136.2 billion in operating cash. Where did it all go?"
        mission="Follow the money into equipment, debt repayments and dividends. Save one finding you can support with a number."
        action="Trace the cash"
        minutes="28–32 minutes"
        artifact="Investor Statement Brief"
      />
      <FieldCase name="cash" />
      <CashFlowInvestorJourney />
    </IFLessonLayout>
  );
}
