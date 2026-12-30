/**
 * Which homepage the site shows at "/".
 *
 * "current" introduces each feature in a short spread below the film. The longer
 * interactive study lives at /cinema. "classic" is the earlier homepage.
 *
 * Both can be seen at any time, whichever is live, at /homepage/current and
 * /homepage/classic. Those two addresses ask search engines not to index them,
 * so the site never has two homepages competing in results.
 */
export const HOMEPAGE_VERSIONS = ["current", "classic"] as const;
export type HomepageVersion = (typeof HOMEPAGE_VERSIONS)[number];

export const HOMEPAGE: HomepageVersion = "current";
