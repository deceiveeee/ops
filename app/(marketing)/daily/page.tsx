import type { Metadata } from "next";
import DailyPuzzleView from "@/components/daily/DailyPuzzleView";
import PuzzleHeader from "@/components/daily/PuzzleHeader";
import styles from "@/components/daily/daily.module.css";
import { LAST_PUZZLE, puzzleNumbered } from "@/lib/daily-puzzle/catalog";
import { dateOfPuzzle, longDate, todaysNumber } from "@/lib/daily-puzzle/schedule";
import { canonicalUrl } from "@/lib/share";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

const DESCRIPTION = "Six clues from one company's annual report. Guess the company in as few clues as you can.";

export const metadata: Metadata = {
  title: "Daily company puzzle — Investing Studio",
  description: DESCRIPTION,
  openGraph: { title: "Which company is this?", description: DESCRIPTION, type: "website", url: "/daily", siteName: "Investing Studio" },
  twitter: { card: "summary_large_image", title: "Which company is this?", description: DESCRIPTION },
};

export default function DailyPage() {
  const today = todaysNumber(new Date());
  // Match the homepage after the final scheduled puzzle. The archive keeps
  // its original number, completion record and share link.
  const number = Math.min(today, LAST_PUZZLE);
  const puzzle = number >= 1 ? puzzleNumbered(number) : null;
  const label = today === number ? "Daily puzzle" : "Latest puzzle";

  return (
    <div className={styles.page}>
      {puzzle ? (
        <DailyPuzzleView eyebrow={label + " #" + number + " · " + longDate(dateOfPuzzle(number))} key={number} puzzle={puzzle} isToday={number === today} shareUrl={canonicalUrl("/daily/" + number, getSiteUrl())} />
      ) : (
        <PuzzleHeader eyebrow="Daily company puzzle" lead={"The first puzzle opens on " + longDate(dateOfPuzzle(1)) + "."} />
      )}
    </div>
  );
}
