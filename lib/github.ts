import * as cheerio from "cheerio";
import { profile } from "./profile";

const CONTRIBUTIONS_URL = `https://github.com/users/${profile.githubUsername}/contributions`;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
  week: number;
  weekday: number;
}

export interface MonthLabel {
  week: number;
  label: string;
}

export interface ContributionCalendar {
  days: ContributionDay[];
  weeks: number;
  total: number;
  maxCount: number;
  currentStreak: number;
  longestStreak: number;
  bestDay: ContributionDay | null;
  monthLabels: MonthLabel[];
}

const EMPTY_CALENDAR: ContributionCalendar = {
  days: [],
  weeks: 0,
  total: 0,
  maxCount: 0,
  currentStreak: 0,
  longestStreak: 0,
  bestDay: null,
  monthLabels: [],
};

function parseCount(tooltip: string): number {
  const match = tooltip.match(/(\d[\d,]*)\s+contribution/i);
  return match ? Number(match[1].replace(/,/g, "")) : 0;
}

function parseDate(date: string): Date | null {
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function levelForCount(
  count: number,
  thresholds: [number, number, number],
): number {
  if (count <= 0) return 0;
  if (count <= thresholds[0]) return 1;
  if (count <= thresholds[1]) return 2;
  if (count <= thresholds[2]) return 3;
  return 4;
}

/**
 * GitHub's public contribution calendar is HTML-only without a token, so the
 * cells and their tooltips are the source for daily counts. Cached by
 * getContributionCalendar so the page does not scrape on every request.
 */
export function parseContributionHtml(html: string): ContributionCalendar {
  const $ = cheerio.load(html);
  const raw: { date: string; count: number; timestamp: number }[] = [];

  $("td.ContributionCalendar-day[data-date]").each((_, element) => {
    const cell = $(element);
    const date = cell.attr("data-date")?.trim() ?? "";
    const parsed = parseDate(date);
    if (!date || !parsed) return;

    const id = cell.attr("id");
    const tooltip = id ? $(`tool-tip[for="${id}"]`).text() : "";

    raw.push({
      date,
      count: parseCount(tooltip),
      timestamp: parsed.getTime(),
    });
  });

  if (raw.length === 0) return EMPTY_CALENDAR;

  raw.sort((a, b) => a.timestamp - b.timestamp);

  const firstDate = new Date(raw[0].timestamp);
  const gridStart = new Date(firstDate);
  gridStart.setUTCDate(firstDate.getUTCDate() - firstDate.getUTCDay());

  const nonZeroCounts = raw
    .filter((entry) => entry.count > 0)
    .map((entry) => entry.count)
    .sort((a, b) => a - b);

  const quartile = (fraction: number): number =>
    nonZeroCounts.length > 0
      ? nonZeroCounts[
          Math.min(
            nonZeroCounts.length - 1,
            Math.floor(nonZeroCounts.length * fraction),
          )
        ]
      : 0;

  const thresholds: [number, number, number] = [
    quartile(0.25),
    quartile(0.5),
    quartile(0.75),
  ];

  const days: ContributionDay[] = raw.map((entry) => {
    const date = new Date(entry.timestamp);
    return {
      date: entry.date,
      count: entry.count,
      level: levelForCount(entry.count, thresholds),
      week: Math.floor((entry.timestamp - gridStart.getTime()) / (7 * DAY_MS)),
      weekday: date.getUTCDay(),
    };
  });

  const weeks = Math.max(...days.map((day) => day.week)) + 1;
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const maxCount = days.reduce((max, day) => Math.max(max, day.count), 0);
  const bestDay = days.reduce<ContributionDay | null>(
    (best, day) => (!best || day.count > best.count ? day : best),
    null,
  );

  let longestStreak = 0;
  let runningStreak = 0;
  let previousDate: number | null = null;

  for (const day of days) {
    const timestamp = new Date(`${day.date}T00:00:00Z`).getTime();
    const isNextDay =
      previousDate !== null && timestamp - previousDate === DAY_MS;

    runningStreak =
      day.count > 0 ? (isNextDay ? runningStreak + 1 : 1) : 0;
    longestStreak = Math.max(longestStreak, runningStreak);
    previousDate = timestamp;
  }

  const countsByDate = new Map(days.map((day) => [day.date, day.count]));
  const cursor = new Date(`${days[days.length - 1].date}T00:00:00Z`);
  const lastKey = cursor.toISOString().slice(0, 10);

  if ((countsByDate.get(lastKey) ?? 0) === 0) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  let currentStreak = 0;
  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    if ((countsByDate.get(key) ?? 0) <= 0) break;
    currentStreak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  const monthLabels: MonthLabel[] = [];
  const seenWeeks = new Set<number>();
  let lastMonth = "";

  for (const day of days) {
    if (seenWeeks.has(day.week)) continue;
    seenWeeks.add(day.week);

    const month = new Date(`${day.date}T00:00:00Z`).toLocaleString("en-US", {
      month: "short",
      timeZone: "UTC",
    });

    if (month !== lastMonth) {
      monthLabels.push({ week: day.week, label: month });
      lastMonth = month;
    }
  }

  return {
    days,
    weeks,
    total,
    maxCount,
    currentStreak,
    longestStreak,
    bestDay,
    monthLabels,
  };
}

/**
 * Fetches and parses the public contribution calendar, cached for one hour.
 * Returns null on failure so the UI can show a graceful fallback.
 */
export async function getContributionCalendar(): Promise<ContributionCalendar | null> {
  try {
    const response = await fetch(CONTRIBUTIONS_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; nikchavan.dev)",
        Accept: "text/html",
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error(
        `GitHub contribution graph failed with status ${response.status}`,
      );
      return null;
    }

    return parseContributionHtml(await response.text());
  } catch (error) {
    console.error("GitHub contribution graph unavailable:", error);
    return null;
  }
}
