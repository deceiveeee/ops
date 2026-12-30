"use client";

import { nextStep, type CourseSlug, type LearningPath } from "@/lib/next-step";
import { useOnboarding } from "@/lib/onboarding/store";
import type { FirstSteps } from "@/lib/onboarding/types";
import { useProgressStore } from "@/lib/progress/store";

/** Use saved work first, then the recommendation from the start guide. */
export default function useLearningStep(path: LearningPath, steps: FirstSteps) {
  const guide = useOnboarding();
  const progress = useProgressStore();
  const loaded = guide.ready && progress.ready;
  const preferred: CourseSlug | null =
    guide.firstStep === "finance-foundations" || guide.firstStep === "investment-foundations" ? guide.firstStep : null;
  const next = loaded ? nextStep(path, progress.isComplete, preferred) : null;
  const first = loaded && guide.firstStep ? steps[guide.firstStep] : null;
  return { loaded, next, first };
}
