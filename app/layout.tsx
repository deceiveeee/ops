import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./refresh.css";
import "./coast.css";
import "./house.css";
import SiteShell from "@/components/layout/SiteShell";
import VisitCounts from "@/components/counts/VisitCounts";
import { SessionProvider } from "@/lib/supabase/session";
import { GUEST_ONLY_BETA } from "@/lib/beta";
import { ProgressProvider } from "@/lib/progress/store";
import { OnboardingProvider } from "@/lib/onboarding/store";
import { getSiteUrl } from "@/lib/site-url";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Investing Studio — Learn investing. Build a portfolio you can explain.",
  description:
    "Learn investing through interactive finance courses. Explore company reports, set portfolio goals, compare investments and test your assumptions.",
  metadataBase: getSiteUrl(),
  // Every page names its own address on the production host as the one to
  // index. "./" resolves against each request's path, so a link that arrives
  // with `?via=link`, on the bare domain or on a preview deployment still
  // points search engines at the same single copy.
  alternates: { canonical: "./" },
  openGraph: {
    title: "Investing Studio",
    description: "Learn investing. Build a portfolio you can explain.",
    type: "website",
    url: getSiteUrl(),
    siteName: "Investing Studio",
  },
  // The large card, so a posted link shows its picture rather than a thumbnail.
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <SessionProvider guestOnly={GUEST_ONLY_BETA}>
          <OnboardingProvider>
            <ProgressProvider>
              <SiteShell>{children}</SiteShell>
            </ProgressProvider>
          </OnboardingProvider>
        </SessionProvider>
        <VisitCounts />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
