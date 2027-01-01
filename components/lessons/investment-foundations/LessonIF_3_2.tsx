"use client";
import FieldCase from "../field/FieldCase";

import DiversificationRiskJourney from "./DiversificationRiskJourney";
import EquityRiskLessonHero from "./EquityRiskLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import { IF_3_2_SOURCE_BASIS } from "./shared";

export default function LessonIF_3_2() {
  return (
    <IFLessonLayout sourceBasis={IF_3_2_SOURCE_BASIS}>
      <EquityRiskLessonHero
        number="3.2"
        title="Why Diversification Changes the Question"
        intro="Put $25 in each of four Berkshire Hathaway holdings. Would the mix have beaten $100 in Apple alone?"
        mission="Replay two quarters from Berkshire’s disclosures. See how company risk differs from broad market risk."
        action="Build the portfolio"
        minutes="18–22 minutes"
        artifact="Portfolio Risk Diagnosis"
      />
      <FieldCase name="holdings" />
      <DiversificationRiskJourney />
    </IFLessonLayout>
  );
}
