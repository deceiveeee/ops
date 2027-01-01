"use client";
import FieldCase from "../field/FieldCase";

import FinancialStatementLessonHero from "./FinancialStatementLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import ThreeStatementsJourney from "./ThreeStatementsJourney";
import { IF_4_1_SOURCE_BASIS } from "./shared";

export default function LessonIF_4_1() {
  return (
    <IFLessonLayout sourceBasis={IF_4_1_SOURCE_BASIS}>
      <FinancialStatementLessonHero
        number="4.1"
        title="The Three Financial Statements"
        intro="Microsoft earned $101.8 billion in a year. Why did its cash balance grow by just $11.9 billion?"
        mission="Find the three statements in the annual report. Follow a sale on credit from delivery to collection and see what Microsoft was still owed at year-end."
        action="Trace the sale"
        minutes="18–22 minutes"
        artifact="Three-Statement Evidence Map"
      />
      <FieldCase name="balance" />
      <ThreeStatementsJourney />
    </IFLessonLayout>
  );
}
