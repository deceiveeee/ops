"use client";

import BetaRiskJourney from "./BetaRiskJourney";
import EquityRiskLessonHero from "./EquityRiskLessonHero";
import IFLessonLayout from "./IFLessonLayout";
import { IF_3_3_SOURCE_BASIS } from "./shared";

export default function LessonIF_3_3() {
  return (
    <IFLessonLayout sourceBasis={IF_3_3_SOURCE_BASIS}>
      <EquityRiskLessonHero
        number="3.3"
        title="What Beta Measures"
        intro="When the market rises 4%, how much of a move would Amgen’s historical beta imply?"
        mission="Test several market moves and find out how much confidence to place in one estimate."
        action="Build CAPM"
        minutes="22–25 minutes"
        artifact="Qualified Beta Reading"
      />
      <BetaRiskJourney />
    </IFLessonLayout>
  );
}
