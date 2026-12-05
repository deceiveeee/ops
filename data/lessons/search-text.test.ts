import { describe, expect, it } from "vitest";
import { findLesson, getAllLessons } from "@/data/courses";
import { SITE_NAME_SUFFIX, searchTextFor, searchTextSlugs } from "./search-text";

describe("lesson search text", () => {
  it("only names lessons that exist", () => {
    const slugs = new Set(getAllLessons().map(({ lesson }) => lesson.slug));
    for (const slug of searchTextSlugs()) expect(slugs, slug).toContain(slug);
  });

  it("fits a search result and reads plainly", () => {
    for (const slug of searchTextSlugs()) {
      const { lesson } = findLesson(slug)!;
      const { title, description } = searchTextFor(lesson);
      const own = title.slice(0, -SITE_NAME_SUFFIX.length);
      // Google cuts titles at roughly 60 characters and descriptions at roughly 160.
      expect(own.length, slug).toBeLessThanOrEqual(60);
      expect(description.length, slug).toBeLessThanOrEqual(160);
      expect(description.length, slug).toBeGreaterThan(60);
      expect(`${title} ${description}`, slug).not.toMatch(/!/);
      expect(own, slug).not.toBe(lesson.title);
    }
  });

  it("keeps every other lesson's own name and subtitle", () => {
    const listed = new Set(searchTextSlugs());
    const others = getAllLessons().filter(({ lesson }) => !listed.has(lesson.slug));
    expect(others.length).toBeGreaterThan(0);
    for (const { lesson } of others) {
      expect(searchTextFor(lesson)).toEqual({
        title: `${lesson.title} — Investing Studio`,
        description: lesson.subtitle,
      });
    }
  });
});
