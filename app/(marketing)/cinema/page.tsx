import type { Metadata } from "next";
import ExpandedHomePage from "@/components/marketing/ExpandedHomePage";
import { LAST_PUZZLE, puzzleNumbered } from "@/lib/daily-puzzle/catalog";
import { dateOfPuzzle, longDate, todaysNumber } from "@/lib/daily-puzzle/schedule";
import { firstSteps, learningPath } from "@/lib/learning-path";
import { canonicalUrl } from "@/lib/share";
import { getSiteUrl } from "@/lib/site-url";
import Cinema from "./Cinema";

export const metadata: Metadata = {
  title: "Investing Studio — Homepage preview",
  robots: { index: false, follow: false },
};

export default function Page({ searchParams }: { searchParams: { scene?: string } }) {
  return (
    <>
      <Cinema initialScene={searchParams.scene} />
      <div id="explore" tabIndex={-1}>
        <FilmCompanion />
      </div>
    </>
  );
}

/** Only the cinema study embeds a playable puzzle. Select it on the server. */
function FilmCompanion() {
  const today = todaysNumber(new Date());
  // After the last published puzzle, the newest one stays up as a past puzzle.
  const number = Math.min(today, LAST_PUZZLE);
  const puzzle = number >= 1 ? puzzleNumbered(number) : null;
  return (
    <ExpandedHomePage
      puzzle={
        puzzle
          ? {
              puzzle,
              isToday: number === today,
              date: longDate(dateOfPuzzle(number)),
              shareUrl: canonicalUrl(`/daily/${number}`, getSiteUrl()),
            }
          : null
      }
      path={learningPath()}
      steps={firstSteps()}
    />
  );
}
