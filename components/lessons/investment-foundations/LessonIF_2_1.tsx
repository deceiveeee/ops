"use client";
import FieldCase from "../field/FieldCase";

import BondLessonHero from "./BondLessonHero";
import BondPromiseJourney from "./BondPromiseJourney";
import IFLessonLayout from "./IFLessonLayout";
import { IF_2_1_SOURCE_BASIS } from "./shared";

export default function LessonIF_2_1() {
  return (
    <IFLessonLayout sourceBasis={IF_2_1_SOURCE_BASIS}>
      <BondLessonHero
        number="2.1"
        title="Reading a Bond’s Promise"
        intro="Apple borrowed $1.5 billion at 4% in May 2023. How much of that interest would you receive on a $2,000 note?"
        mission="Read the five-year terms, build the payment schedule and separate a price drop from a missed payment."
        action="Decode the bond"
        minutes="15–18 minutes"
        artifact="One Bond Payment Map"
      />
      <FieldCase name="coupon" />
      <BondPromiseJourney />
    </IFLessonLayout>
  );
}
