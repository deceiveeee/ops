"use client";

import Link from "next/link";
import type { LearningPath } from "@/lib/next-step";
import type { FirstSteps } from "@/lib/onboarding/types";
import useLearningStep from "./useLearningStep";
import useCoverMotion from "./useCoverMotion";
import styles from "./cover.module.css";

function Arrow() {
  return (
    <span aria-hidden="true" className={styles.mark}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M3 12h17m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </span>
  );
}

export default function HomePage({ path, steps }: { path: LearningPath; steps: FirstSteps }) {
  const { books, disc, report, coin } = useCoverMotion();
  const { loaded, first, next } = useLearningStep(path, steps);
  // Keep both course paths available even when there is a lesson to resume.
  const course = first?.href === "/daily" ? null : first;
  const resume = next ?? course;

  return (
    <>
      <section className={styles.spread} aria-labelledby="home-title">
        <div className={styles.copy}>
          <h1 id="home-title">Courses</h1>
          <p>Learn how markets work, then build <Link href="/plan">your investment plan</Link>.</p>
          <div className={styles.actions}>
            <Link className={styles.action} href="/courses" data-next-line={!resume ? (loaded ? "ready" : "loading") : undefined}>
              Explore courses <Arrow />
            </Link>
            {resume && (
              <Link className={styles.secondary} href={resume.href} title={resume.title} data-next-line="ready">
                {next ? "Continue learning" : course?.action}
              </Link>
            )}
          </div>
        </div>
        <div className={styles.books} ref={books}>
          <Link className={styles.finance} href="/courses/finance-foundations" aria-label="Finance Foundations" />
          <Link className={styles.investment} href="/courses/investment-foundations" aria-label="Investment Foundations" />
        </div>
      </section>

      <section id="studio" className={styles.studio} aria-labelledby="studio-title">
        <div className={styles.spread}>
          <div className={styles.weights} aria-hidden="true">
            <video ref={disc} muted playsInline disablePictureInPicture preload="auto" />
          </div>
          <div className={styles.copy}>
            <h2 id="studio-title">Studio</h2>
            <p>Research companies, estimate their value and build a practice portfolio.</p>
            <div className={styles.actions}>
              <Link className={styles.action} href="/studio">Open Studio <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="reports" className={styles.spread} aria-labelledby="reports-title">
        <div className={styles.copy}>
          <h2 id="reports-title">Company reports</h2>
          <p>Read annual and quarterly reports from the SEC, one section at a time.</p>
          <div className={styles.actions}>
            <Link className={styles.action} href="/studio/filings">Find a company <Arrow /></Link>
          </div>
        </div>
        <div className={styles.report} aria-hidden="true">
          <video ref={report} muted playsInline disablePictureInPicture preload="auto" />
        </div>
      </section>

      <section id="puzzle" className={styles.puzzle} aria-labelledby="home-puzzle-title">
        <div className={styles.puzzleSpread}>
          <div className={styles.copy}>
            <h2 id="home-puzzle-title">Six clues. <span>One company.</span></h2>
            <div className={styles.actions}>
              <Link className={styles.action} href="/daily" prefetch={false}>Play the daily puzzle <Arrow /></Link>
            </div>
          </div>
          <canvas ref={coin} className={styles.coin} width="1240" height="1240" aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
