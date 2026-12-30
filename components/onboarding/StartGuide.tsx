"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GUIDE_QUESTIONS } from "@/lib/onboarding/questions";
import { useOnboarding } from "@/lib/onboarding/store";
import type { FirstSteps, GuideGoal, GuideStart } from "@/lib/onboarding/types";
import GuideCompass, { destinationNames } from "./GuideCompass";
import styles from "./start-guide.module.css";

const STEPS = 3;

/**
 * The start guide: what brought you here, where you are starting from, then
 * your first step and how the site's parts fit together.
 *
 * Each answer explains the part of the site it belongs to as soon as it is
 * picked, so the questions double as a tour. Answers are saved as they are
 * picked, in this browser only, and the homepage greeting reads the result.
 */
export default function StartGuide({ steps, retake }: { steps: FirstSteps; retake: boolean }) {
  const guide = useOnboarding();
  const [index, setIndex] = useState<number | null>(null);
  const [missing, setMissing] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Open where the visitor left off, once their saved answers have been read.
  useEffect(() => {
    if (!guide.ready || index !== null) return;
    const answers = guide.snapshot?.answers ?? {};
    if (retake) setIndex(0);
    else if (guide.isComplete) setIndex(2);
    else if (answers.goal && !answers.start) setIndex(1);
    else setIndex(0);
  }, [guide.ready, guide.isComplete, guide.snapshot, retake, index]);

  // Move focus to the new question after Next or Back, not on first load.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    // On small screens Next may have been below the fold. Keep the dial in view.
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
  }, [index]);

  const go = (next: number) => {
    moved.current = true;
    setMissing(false);
    setIndex(next);
  };

  const answers = guide.snapshot?.answers ?? {};
  const destination = index === 2 ? guide.firstStep ?? "finance-foundations" : null;
  const question = index === null ? undefined : GUIDE_QUESTIONS[index];
  const chosen = question && answers[question.id];
  const explains = question?.options.find((option) => option.id === chosen)?.explains;

  const next = () => {
    if (!chosen) { setMissing(true); return; }
    if (index === 1) { guide.complete(); go(2); return; }
    go(1);
  };

  return (
    <>
      <div className={styles.page} aria-busy={index === null}>
        {index !== null && (
          <div className={styles.sheet}>
            <p className={styles.count}>Find where to start · Step {index + 1} of {STEPS}</p>
            <h1 ref={heading} tabIndex={-1} id={question && `guide-${question.id}`} className={destination ? styles.resultHeading : styles.title}>
              {question?.prompt ?? "Your first step"}
            </h1>
            {destination ? (
              <>
                <div className={styles.first}>
                  <div className={styles.firstCopy} data-volume={destination}>
                    <span className="bound-volume" aria-hidden="true" />
                    <p className={styles.firstName}>{destinationNames[destination]}</p>
                    <p className={styles.firstTitle}>{steps[destination].title}</p>
                  </div>
                  <Link href={steps[destination].href} className={styles.pill}>
                    {steps[destination].action} <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className={styles.actions}>
                  <button type="button" className={styles.textButton} onClick={() => { guide.reopen(); go(0); }}>Change my answers</button>
                </div>
              </>
            ) : question && (
              <>
                <div role="radiogroup" aria-labelledby={`guide-${question.id}`} className={styles.options}>
                  {question.options.map((option) => (
                    <label key={option.id} className={styles.option}>
                      <input
                        type="radio"
                        name={question.id}
                        value={option.id}
                        checked={chosen === option.id}
                        onChange={() => { setMissing(false); guide.setAnswer(question.id, option.id as GuideGoal | GuideStart); }}
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
                <p className={styles.explains} aria-live="polite">{explains ?? ""}</p>
                {missing ? <p className={styles.error} role="alert">Pick one to continue.</p> : null}
                <div className={styles.actions}>
                  <button type="button" className={styles.pill} onClick={next}>Next <span aria-hidden="true">→</span></button>
                  {index > 0 ? <button type="button" className={styles.textButton} onClick={() => go(index - 1)}>Back</button> : null}
                </div>
              </>
            )}
          </div>
        )}
      </div>
      <GuideCompass choice={chosen ?? (index === 1 ? answers.goal : undefined)} destination={destination} />
      {destination && (
        <section className={styles.further}>
          <h2 className={styles.subTitle}>How the site fits together</h2>
          <ol className={styles.path}>
            <li><Link href="/courses/finance-foundations">Finance Foundations</Link><span>How value, risk, markets and portfolios connect. Start here if finance is new to you.</span></li>
            <li><Link href="/courses/investment-foundations">Investment Foundations</Link><span>Then develop an investment approach you can explain, one decision at a time.</span></li>
          </ol>
          <p className={styles.small}>
            <Link href="/studio">Studio</Link> and the <Link href="/daily">daily puzzle</Link> are open at any time, with no course needed.
            Your answers and progress are saved in this browser. An account is optional; it carries your finished lessons to another device.
          </p>
          <Link href="/courses" className={styles.textLink}>See both courses</Link>
        </section>
      )}
    </>
  );
}
