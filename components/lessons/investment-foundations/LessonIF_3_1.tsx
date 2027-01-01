"use client";
import FieldCase from "../field/FieldCase";

import EquityRiskLessonHero from "./EquityRiskLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import ShareholderRiskJourney from "./ShareholderRiskJourney";
import { IF_3_1_SOURCE_BASIS } from "./shared";

export default function LessonIF_3_1() {
  return (
    <IFLessonLayout sourceBasis={IF_3_1_SOURCE_BASIS}>
      <EquityRiskLessonHero
        number="3.1"
        title="What Risk Means for a Shareholder"
        intro="Apple paid the same dividend three quarters in a row in 2021. What happened to the share price?"
        mission="Trace $100 in sales, then compare price risk with the uncertainty of dividend income."
        action="Open the risk lenses"
        minutes="18–20 minutes"
        artifact="Three-Lens Risk Map"
      />
      <FieldCase name="scale" />
      <ShareholderRiskJourney />
    </IFLessonLayout>
  );
}
