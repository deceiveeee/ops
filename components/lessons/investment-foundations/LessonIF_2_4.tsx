"use client";

import BondLessonHero from "./BondLessonHero";
import DefaultRiskJourney from "./DefaultRiskJourney";
import IFLessonLayout from "./IFLessonLayout";
import { IF_2_4_SOURCE_BASIS } from "./shared";

export default function LessonIF_2_4() {
  return (
    <IFLessonLayout sourceBasis={IF_2_4_SOURCE_BASIS}>
      <BondLessonHero
        number="2.4"
        title="Default Risk: Can the Issuer Deliver?"
        intro="Valaris owed about $19.3 million in interest on July 15, 2020. What arrived in investors’ accounts?"
        mission="Check the missed payment. Then compare Apple and Amazon using their cash flow statements."
        action="Check the payment"
        minutes="18–20 minutes"
        artifact="One credit evidence file"
      />
      <DefaultRiskJourney />
    </IFLessonLayout>
  );
}
