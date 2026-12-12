import { describe, expect, it } from "vitest";
import { parseContributionHtml } from "@/lib/github";

type FixtureEntry = {
  date: string;
  count: number;
};

function fixture(entries: FixtureEntry[]): string {
  const cells = entries
    .map(
      (entry, index) =>
        `<td class="ContributionCalendar-day" data-date="${entry.date}" id="d${index}"></td>`,
    )
    .join("");

  const tooltips = entries
    .map((entry, index) => {
      const text =
        entry.count === 0
          ? "No contributions on this day."
          : `${entry.count} contribution${entry.count === 1 ? "" : "s"} on this day.`;
      return `<tool-tip for="d${index}">${text}</tool-tip>`;
    })
    .join("");

  return `<table><tbody><tr>${cells}</tr></tbody></table>${tooltips}`;
}

const entries: FixtureEntry[] = [
  { date: "2026-01-01", count: 2 },
  { date: "2026-01-02", count: 0 },
  { date: "2026-01-03", count: 3 },
  { date: "2026-01-04", count: 1 },
  { date: "2026-01-05", count: 4 },
  { date: "2026-02-01", count: 5 },
];

describe("parseContributionHtml", () => {
  it("parses daily counts, totals, and the best day", () => {
    const calendar = parseContributionHtml(fixture(entries));

    expect(calendar.days).toHaveLength(6);
    expect(calendar.total).toBe(15);
    expect(calendar.maxCount).toBe(5);
    expect(calendar.bestDay?.date).toBe("2026-02-01");
    expect(calendar.bestDay?.count).toBe(5);
    expect(calendar.weeks).toBe(6);
  });

  it("computes streaks without counting gaps between entries", () => {
    const calendar = parseContributionHtml(fixture(entries));

    expect(calendar.longestStreak).toBe(3);
    expect(calendar.currentStreak).toBe(1);
  });

  it("labels each month at the first week that contains it", () => {
    const calendar = parseContributionHtml(
      fixture([
        { date: "2026-01-01", count: 2 },
        { date: "2026-02-01", count: 5 },
      ]),
    );

    expect(calendar.monthLabels).toEqual([
      { week: 0, label: "Jan" },
      { week: 5, label: "Feb" },
    ]);
  });

  it("returns an empty calendar for markup without contribution cells", () => {
    expect(parseContributionHtml("<p>Nothing here</p>")).toEqual({
      days: [],
      weeks: 0,
      total: 0,
      maxCount: 0,
      currentStreak: 0,
      longestStreak: 0,
      bestDay: null,
      monthLabels: [],
    });
  });
});
