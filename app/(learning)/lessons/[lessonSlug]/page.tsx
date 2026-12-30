import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, findLesson, getAllLessons } from "@/data/courses";
import { searchTextFor } from "@/data/lessons/search-text";
import { hasLessonComponent } from "@/lib/lessonSlugs";
import LessonMount from "@/components/lessons/LessonMount";
import ShareMenu from "@/components/share/ShareMenu";
import SectionLabel from "@/components/ui/SectionLabel";
import { canonicalUrl } from "@/lib/share";
import { getSiteUrl } from "@/lib/site-url";

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ lessonSlug: l.lesson.slug }));
}

/**
 * What a link to this lesson says when it is posted somewhere: the lesson's
 * own title and the question it answers, with the picture drawn beside it by
 * `opengraph-image.tsx`. A search result can use other wording, set in
 * `data/lessons/search-text.ts`; the shared card keeps the lesson's own name.
 */
export function generateMetadata({ params }: { params: { lessonSlug: string } }) {
  const l = findLesson(params.lessonSlug);
  if (!l) return { title: "Lesson — Investing Studio" };
  const { lesson } = l;
  const search = searchTextFor(lesson);
  return {
    title: search.title,
    description: search.description,
    openGraph: {
      title: lesson.title,
      description: lesson.subtitle,
      type: "article",
      url: `/lessons/${lesson.slug}`,
      siteName: "Investing Studio",
    },
    twitter: { card: "summary_large_image", title: lesson.title, description: lesson.subtitle },
  };
}

function LessonShare({ slug, title, subtitle }: { slug: string; title: string; subtitle: string }) {
  return <ShareMenu url={canonicalUrl(`/lessons/${slug}`, getSiteUrl())} title={title} text={subtitle} label="Share this lesson" />;
}

export default function LessonPage({ params }: { params: { lessonSlug: string } }) {
  const found = findLesson(params.lessonSlug);
  if (!found) notFound();
  const { course, module, lesson } = found;
  const courseReturnHref =
    course.slug === "investment-foundations"
      ? `/courses/${course.slug}#portfolio-missions`
      : `/courses/${course.slug}#module-${module.order}`;

  if (hasLessonComponent(lesson.slug)) {
    return (
      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-0 terminal-grid opacity-20" />
        <div className="relative z-30 mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 pt-6 sm:px-8">
          <Link
            data-volume={course.slug} href={courseReturnHref}
            className="inline-flex min-h-11 items-center font-sans text-[12px] font-medium tracking-[0.02em] text-slate-400 hover:text-accent-cyan"
          >
            <span aria-hidden="true" className="bound-volume" />
            ← {course.title} · {module.unitLabel ?? `Module ${String(module.order).padStart(2, "0")}`}
          </Link>
          <LessonShare slug={lesson.slug} title={lesson.title} subtitle={lesson.subtitle} />
        </div>
        <LessonMount slug={lesson.slug} />
      </div>
    );
  }

  const all = getAllLessons();
  const idx = all.findIndex((l) => l.lesson.slug === lesson.slug);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx < all.length - 1 ? all[idx + 1] : null;

  const isComingSoon = lesson.status === "coming-soon";
  const statusLabel = isComingSoon ? "Coming soon" : "In development";
  const statusNote = isComingSoon
    ? "This lesson is on the roadmap. The objectives below preview what it will cover."
    : "The interactive version of this lesson is still being built. The objectives below describe what it will teach.";

  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute inset-0 terminal-grid opacity-30" />
      <div className="relative mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative z-30 flex items-center justify-between gap-3">
          <Link data-volume={course.slug} href={courseReturnHref} className="font-sans text-xs tracking-[0.01em] text-slate-400 hover:text-accent-cyan">
            <span aria-hidden="true" className="bound-volume" />
            ← {course.title} · {module.unitLabel ?? `Module ${String(module.order).padStart(2, "0")}`}
          </Link>
          <LessonShare slug={lesson.slug} title={lesson.title} subtitle={lesson.subtitle} />
        </div>

        <SectionLabel index={`Lesson · ${lesson.type}`} eyebrow={module.title} className="mt-6" tone="cyan" />
        <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
          {lesson.title}
        </h1>
        <p className="mt-4 text-balance text-slate-300">{lesson.subtitle}</p>

        <div className="mt-6 flex flex-wrap gap-2 font-sans text-[12px] tracking-[0.01em] text-slate-500">
          <span className="rounded-full border border-white/10 px-2.5 py-0.5">{lesson.type}</span>
          <span className="rounded-full border border-white/10 px-2.5 py-0.5">{lesson.estimatedMinutes} min</span>
          <span className="rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2.5 py-0.5 text-accent-cyan">{statusLabel}</span>
          <span className="rounded-full border border-white/10 px-2.5 py-0.5">{module.role.replace(/-/g, " ")}</span>
        </div>

        <div className="mt-8 glass-panel p-6">
          <p className="text-balance text-slate-300">
            {statusNote}
          </p>

          <div className="mt-6">
            <div className="font-sans text-[12px] tracking-[0.01em] text-slate-500">Learning objectives</div>
            <ul className="mt-3 space-y-2">
              {lesson.learningObjectives.map((o) => (
                <li key={o} className="flex gap-2 text-sm text-slate-300">
                  <span className="text-accent-cyan">·</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
          {prev ? (
            <Link href={`/lessons/${prev.lesson.slug}`} className="group">
              <div className="font-sans text-[12px] tracking-[0.01em] text-slate-500">Previous</div>
              <div className="text-sm text-slate-200 group-hover:text-accent-cyan">{prev.lesson.title}</div>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/lessons/${next.lesson.slug}`} className="group text-right">
              <div className="font-sans text-[12px] tracking-[0.01em] text-slate-500">Next</div>
              <div className="text-sm text-slate-200 group-hover:text-accent-cyan">{next.lesson.title}</div>
            </Link>
          ) : (
            <span />
          )}
        </div>

        <div className="mt-10">
          <Link
            data-volume={course.slug} href={courseReturnHref}
            className="font-sans text-xs tracking-[0.01em] text-slate-400 hover:text-accent-cyan"
          >
            ← Back to {course.title}
          </Link>
        </div>
      </div>
    </div>
  );
}
