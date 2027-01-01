import Link from "next/link";
import Image from "next/image";
import { photographs } from "@/components/lessons/field/photographs";
import { courses } from "@/data/courses";
import { courseFacts, curriculum, firstStep, type CurriculumItem } from "@/components/courses/courseFacts";
import AmbientFilm from "@/components/layout/AmbientFilm";
import CourseBadge from "@/components/courses/CourseBadge";
import styles from "@/components/courses/courses-list.module.css";

export const metadata = {
  title: "Courses — Investing Studio",
  description: "What each course teaches: Finance Foundations module by module, and Investment Foundations mission by mission.",
};

function SampleLesson({ finance }: { finance: boolean }) {
  const photo = finance ? photographs.chipotle : photographs.microsoft;
  const slug = finance ? "sensitivity-and-scenario-analysis" : "if-4-1-the-three-financial-statements";
  return (
    <div className={styles.sample}>
      <Link href={"/lessons/" + slug} prefetch={false}>
        <Image alt="" src={photo.src} width={92} height={74} unoptimized={finance} />
        <span>
          <small>Try a case <span aria-hidden="true">↗</span></small>
          {finance ? "Would you open another Chipotle?" : "Where did Microsoft’s profit go?"}
        </span>
      </Link>
      <small className={styles.credit}><a href={photo.original} target="_blank" rel="noreferrer">{photo.by}</a> · <a href={photo.terms} target="_blank" rel="noreferrer">{photo.license}</a> · Cropped</small>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19 19 5M7 5h12v12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** "25 min" stays on one line: a phone otherwise breaks it at the space. */
function keepTogether(text: string): string {
  return text.replace(/ (min|hours?)\b/g, " $1");
}

type Row = {
  slug: string;
  title: string;
  number: number;
  summary: string;
  facts: string[];
  start: { href: string; label: string; title: string };
  learnLabel: string;
  items: CurriculumItem[];
  primary: boolean;
};

/**
 * The two courses, one wide panel each: the course and its first step on the
 * left, and on the right everything it teaches, module by module or mission
 * by mission, so a visitor can see what they would learn before starting.
 * Every line restates the course data. The look is the homepage's.
 */
export default function CoursesPage() {
  const rows: Row[] = [];
  const finance = courses.find((course) => course.slug === "finance-foundations");
  const investment = courses.find((course) => course.slug === "investment-foundations");
  if (finance) {
    rows.push({
      slug: finance.slug,
      title: finance.title,
      number: 1,
      summary: "How value, risk, markets and portfolios connect.",
      facts: courseFacts(finance.slug),
      start: firstStep(finance.slug),
      learnLabel: "What you will learn, module by module",
      items: curriculum(finance.slug),
      primary: true,
    });
  }
  if (investment) {
    rows.push({
      slug: investment.slug,
      title: investment.title,
      number: 2,
      summary: "Develop an investment approach you can explain, one decision at a time.",
      facts: courseFacts(investment.slug),
      start: firstStep(investment.slug),
      learnLabel: "What you will decide, mission by mission",
      items: curriculum(investment.slug),
      primary: false,
    });
  }

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <AmbientFilm name="passage" />
        <div className={styles.spread}>
          <div>
            <p className={styles.eyebrow}>
              Investing courses
            </p>
            <h1 className={styles.title}>
              What you will learn,{" "}
              <span className={styles.accent}>
                <span className={styles.loop}>course</span> by <span className={styles.loop}>course.</span>
              </span>
            </h1>
          </div>
          <nav className={styles.bindings} aria-label="Jump to a course">
            {rows.map(row => (
              <a key={row.slug} href={`#${row.slug}`} aria-label={row.title} data-volume={row.slug}>
                <span aria-hidden="true" className="bound-volume" />
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className={styles.inner}>
        <div className={styles.cards}>
          {rows.map((row) => (
            <article key={row.slug} id={row.slug} className={styles.card} data-course={row.number} aria-labelledby={`course-${row.slug}`}>
              <div className={styles.side}>
                <div className={styles.cardTop}>
                  <CourseBadge number={row.number} />
                  <span className="sr-only">Course {row.number}</span>
                  {row.primary ? <span className={styles.startHere}>Start here</span> : null}
                </div>
                <h2 id={`course-${row.slug}`} className={styles.courseName}>
                  <Link href={`/courses/${row.slug}`}>{row.title}</Link>
                </h2>
                <p className={styles.summary}>{row.summary}</p>
                <p className={styles.meta}>{row.facts.join(" · ")}</p>
                <div className={styles.start}>
                  <Link href={row.start.href} className={row.primary ? styles.pill : styles.pillOutline}>{row.start.label} <Arrow /></Link>
                  <span className={styles.startTitle}>{keepTogether(row.start.title)}</span>
                </div>
                <SampleLesson finance={row.primary} />
              </div>
              <div className={styles.sheet}>
                <h3 className={styles.label}>{row.learnLabel}</h3>
                <ol className={row.items.some((item) => item.line) ? styles.modules : styles.missions}>
                  {row.items.map((item) => (
                    <li key={item.number}>
                      <span className={styles.itemNum} aria-hidden="true">
                        {item.number}
                        <svg viewBox="0 0 34 28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                          <path pathLength="1" d="M28 6C20 -1 5 4 2.8 13C.2 23.4 13.9 28 24.6 23.2C35.6 18.3 33.5 5.9 23 3.7C19.3 3 15.7 3.6 12.4 5.1" />
                        </svg>
                      </span>
                      <span className={styles.itemText}>
                        <Link href={item.href} className={styles.itemTitle}>{item.title}</Link>
                        {item.line ? <span className={styles.itemLine}>{item.line}</span> : null}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.after}>
          <p>Studio is open without taking a course, and the decisions you save in a course stay in <Link href="/plan">your plan</Link>.</p>
          <Link href="/studio" className={styles.pill}>Open Studio <Arrow /></Link>
        </div>
      </div>
    </div>
  );
}
