import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

/**
 * Rebuilt at most once an hour. Without this the file is written once per
 * release, and the date below would do nothing until somebody deployed.
 */
export const revalidate = 3600;

/**
 * The rule against crawling single company reports is paused, at the owner's
 * request, until 1 January 2027 is over everywhere in the United States
 * (midnight in Hawaii is 10:00 UTC). It then returns without a release. Once
 * that has happened, this date and its check can be deleted.
 */
export const REPORT_RULE_RETURNS = Date.UTC(2027, 0, 2, 10);

/**
 * Preview deployments must not be indexed.
 *
 * Every push publishes a preview carrying a full copy of the site on its own
 * hostname. Inviting crawlers into those means the same lessons compete with
 * production for the same queries, on hosts that stop existing — and the
 * cleanup is slower than the mistake.
 *
 * The test is deliberately "known to be something other than production" rather
 * than "not known to be production". `VERCEL_ENV` is absent when running
 * locally and on any non-Vercel host, and neither of those should silently lose
 * its rules; only a deployment that positively identifies itself as preview or
 * development is closed off.
 *
 * Nothing here is a security boundary. It asks well-behaved crawlers not to
 * index; keeping a preview genuinely private is what Vercel's deployment
 * protection is for.
 */
export default function robots(): MetadataRoute.Robots {
  const environment = process.env.VERCEL_ENV;
  if (environment && environment !== "production") {
    // No sitemap either. Naming one would undercut the request it accompanies.
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/auth/",
        "/login",
        "/signup",
        "/forgot-password",
        // Single company reports. Each is a copy of a public SEC document, and
        // opening one can make this site ask the SEC for it, so crawlers working
        // through them use up the request allowance learners need. The trailing
        // slash keeps the report finder at /studio/filings open.
        ...(Date.now() >= REPORT_RULE_RETURNS ? ["/studio/filings/"] : []),
      ],
    },
    sitemap: new URL("/sitemap.xml", getSiteUrl()).toString(),
  };
}
