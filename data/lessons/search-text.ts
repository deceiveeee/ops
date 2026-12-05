import type { Lesson } from "@/data/courses/types";

/**
 * What a lesson says in a search result: the page title and the description
 * under it. Everywhere else (the lesson's heading, course pages, the progress
 * rail and a shared link's preview card) keeps the lesson's own name.
 *
 * A lesson is listed here only when search data shows its own name is not what
 * people search for. On 4 December 2026, Search Console showed these three on
 * Google's first page (average positions 7.8 to 9.3) with 534 impressions and
 * one click between them since September. The searches Google did show for the
 * discount-rate lesson were questions, such as "is discount rate and required
 * return the same", which the lesson's name does not answer.
 *
 * Every line must be something the lesson itself teaches. Check the result in
 * Search Console (Performance, filtered to the page) a few weeks after release.
 */
const SEARCH_TEXT: Record<string, { title: string; description: string }> = {
  "required-return-to-discount-rate": {
    title: "Is the discount rate the same as the required return?",
    description:
      "Yes. The return investors require is the rate used to price expected future cash flows: $110 next year at a 10% required return is worth $100 today.",
  },
  "portfolio-risk-free-tangency-sharpe": {
    title: "Tangency portfolio and Sharpe ratio, with worked examples",
    description:
      "The Sharpe ratio is the return above the risk-free rate per unit of volatility. The tangency portfolio is the risky portfolio with the highest Sharpe ratio.",
  },
  "capm-tangency-becomes-market-portfolio": {
    title: "Why the tangency portfolio is the market portfolio in CAPM",
    description:
      "Prices and expected returns adjust until the portfolio investors want to hold matches the assets that exist. Watch it happen in a two-company market.",
  },
};

export const SITE_NAME_SUFFIX = " — Investing Studio";

/** The slugs given their own search wording, for tests. */
export const searchTextSlugs = (): string[] => Object.keys(SEARCH_TEXT);

/** The search-result title and description for a lesson, falling back to its own name and subtitle. */
export function searchTextFor(lesson: Pick<Lesson, "slug" | "title" | "subtitle">): {
  title: string;
  description: string;
} {
  const own = SEARCH_TEXT[lesson.slug];
  return {
    title: `${own?.title ?? lesson.title}${SITE_NAME_SUFFIX}`,
    description: own?.description ?? lesson.subtitle,
  };
}
