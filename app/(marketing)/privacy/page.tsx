import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Section } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy — Investing Studio",
  description: "How Investing Studio saves completed lessons, optional quiz progress and work kept on your device.",
};

// Cloud fields are defined in lib/progress/snapshot.ts. Keep this disclosure
// in step with forCloud and the per-lesson consent control.
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      updated="1 January 2027"
      summary="You can learn without an account. Signing in carries finished lessons across devices. You decide whether to sync unfinished quizzes, one lesson at a time."
    >
      <Section heading="An account is optional">
        <p>
          You can use the courses and Studio as a guest. If you sign in, Supabase handles
          authentication and stores your account email and learning progress. When Google sign-in
          is available and you choose it, Google shares the account information shown on its
          consent screen with the sign-in service.
        </p>
        <p>
          When you sign in, completed lessons on this browser join those already on your account.
          After signing out, you can see that account’s progress again by signing back in.
        </p>
      </Section>
      <Section heading="Resuming a quiz">
        <p>
          Supported quizzes remember your selections in this browser. To continue on another
          device, check “Sync quiz progress” in that lesson and sign in. The setting starts off.
          When you enable it, your existing and future multiple-choice selections and activity
          checkpoints for that lesson can be saved to your account. We record lesson and question
          identifiers, option numbers and update times. These can reveal which answers you chose.
        </p>
        <p>
          Uncheck the setting while signed in to remove that lesson’s quiz selections from the
          sync record the next time it saves. We keep the off setting and its time so another
          device does not upload an old copy. Your completed lessons and copies already saved
          on your devices remain.
        </p>
        <p>
          Written responses, personal preferences, notes, research and portfolio plans are outside
          quiz sync. Some activities only hold your work while the page is open. Export a copy of
          your plan from Studio before clearing this site’s data.
        </p>
      </Section>
      <Section heading="Signing in">
        <p>
          Sign-in cookies keep your session active. If you start Google sign-in, a short-lived
          cookie also remembers the page to return to for up to ten minutes. Signing out ends
          your session on that device. These cookies are not used for advertising.
        </p>
      </Section>

      <Section heading="What we do measure">
        <p>
          The site uses Vercel Analytics and Vercel Speed Insights to count page views and record
          how quickly pages load. These report in aggregate — which pages are visited, roughly
          where in the world from, what kind of device and browser — and are not used to identify
          you or to build a profile of you. They do not use cookies.
        </p>
        <p>
          Through the same Vercel Analytics, the site also counts six things, so we can tell whether
          it is working: finishing the first stage of a lesson, finishing a lesson, solving the daily
          puzzle, sharing a page with a Share button, opening a page someone shared that way, and
          coming back within a week. Each count carries at most two details: which lesson, which
          puzzle and how many clues it took, or how a page was shared (a copied link, another app,
          or Google Classroom). None carries your answers, your plan, the companies you look at or
          guess, anything you wrote, or anything that identifies you, and none is tied to your
          account, even when you are signed in.
        </p>
        <p>
          To keep those counts honest, your browser keeps two small notes that are never sent: the
          date you last opened the site, so a return within a week can be counted as a plain yes,
          and which lessons and puzzles have already been counted, so doing one again does not
          count twice. Links made by the Share buttons end in{" "}
          <span className="whitespace-nowrap">&ldquo;?via=link&rdquo;</span>,{" "}
          <span className="whitespace-nowrap">&ldquo;?via=app&rdquo;</span> or{" "}
          <span className="whitespace-nowrap">&ldquo;?via=classroom&rdquo;</span>. That says how the link was shared
          and nothing about who shared it, and it is removed from the address bar once the page
          opens.
        </p>
        <p>
          That is the whole of it. There is no advertising network, no tracking pixel, no session
          recording, and no third-party analytics beyond those two.
        </p>
      </Section>

      <Section heading="If you report a problem">
        <p>
          The Report a problem button at the bottom of every page opens a short form. Nothing is sent
          unless you press Send. When you do, we receive four things: what you typed, the address of
          the page you were on, your screen size, and your browser&rsquo;s name and version. They are
          stored with Supabase, the same service that handles accounts.
        </p>
        <p>
          A report is not linked to your account, your device or your IP address. Only we can read
          reports, and we read them to find and fix problems on the site. Please leave your name and
          contact details out of what you type.
        </p>
      </Section>

      <Section heading="Where the financial data comes from">
        <p>
          Company filings come from the U.S. Securities and Exchange Commission, and industry cost
          of capital from Aswath Damodaran at NYU Stern. Those are fetched by our server, not by
          your browser, so neither of them sees you, your address or your device.
        </p>
        <p>
          When Studio links you out to a filing or another site, that is an ordinary link. Once you
          follow it you are on their site and their privacy terms apply, not ours.
        </p>
      </Section>

      <Section heading="Hosting">
        <p>
          The site is hosted by Vercel, whose servers keep standard request logs including IP
          addresses, as any web server does. We do not combine those logs with anything else, and
          we have no other way of connecting a request to a person.
        </p>
      </Section>

      <Section heading="Children">
        <p>
          The site is intended for a general audience learning about investing. Reading it collects
          nothing that identifies anyone, and a problem report holds nothing about you beyond what
          you type into it. An account holds an email address, so it is not meant for children
          under 13, and we do not knowingly keep an account for one. If you believe a child has
          made an account here, write to the address on the terms page and it will be deleted.
        </p>
      </Section>

      <Section heading="Your control">
        <p>
          Clearing this site’s data in your browser removes the local copy, including unsynced
          progress. It does not delete data already saved to your account.
        </p>
        <p>
          To request deletion of your account and its saved progress, write to the address on the{" "}
          <Link href="/terms" className="text-accent-cyan hover:underline">
            terms page
          </Link>{" "}
          and we will delete your account and its progress. There is no self-service delete button yet, which is a gap we
          would rather name than hide.
        </p>
        <p>
          A problem report is not tied to you, so we cannot find yours by name. If you sent one with
          something personal in it, write to us with roughly when you sent it and what it said, and we
          will delete it.
        </p>
      </Section>

      <Section heading="Changes">
        <p>
          If this changes — if accounts arrive, or anything new is added that collects data — this
          page will be updated and its date changed before that reaches the live site.
        </p>
        <p>
          Questions about any of this can go to the address on the{" "}
          <Link href="/terms" className="text-accent-cyan hover:underline">
            terms page
          </Link>
          .
        </p>
      </Section>
    </LegalPage>
  );
}
