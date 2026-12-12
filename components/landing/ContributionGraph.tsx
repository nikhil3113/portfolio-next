import { ArrowUpRight, Github } from "lucide-react";
import {
  getContributionCalendar,
  type ContributionCalendar,
  type ContributionDay,
} from "@/lib/github";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

const LEVEL_CLASSES = [
  "bg-muted",
  "bg-primary/20",
  "bg-primary/40",
  "bg-primary/70",
  "bg-primary",
] as const;

function formatTooltip(day: ContributionDay): string {
  const label = day.count === 1 ? "contribution" : "contributions";
  const date = new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return `${day.count} ${label} on ${date}`;
}

function Heatmap({ calendar }: { calendar: ContributionCalendar }) {
  const byWeek = new Map<number, Map<number, ContributionDay>>();
  const monthLabels = calendar.monthLabels.filter(
    (label, index) =>
      index % 2 === 0 && label.week < Math.max(calendar.weeks - 2, 0),
  );

  for (const day of calendar.days) {
    const week = byWeek.get(day.week) ?? new Map<number, ContributionDay>();
    week.set(day.weekday, day);
    byWeek.set(day.week, week);
  }

  return (
    <div>
      <div className="relative mb-1 h-3">
        {monthLabels.map(({ week, label }) => (
          <span
            key={`${week}-${label}`}
            className="absolute whitespace-nowrap font-mono text-xs text-muted-foreground"
            style={{
              left: `${(week / Math.max(calendar.weeks, 1)) * 100}%`,
            }}
          >
            {label}
          </span>
        ))}
      </div>

      <div
        role="img"
        aria-label={`GitHub contribution graph for the last year: ${calendar.total} contributions`}
        className="flex gap-0.5"
      >
        {Array.from({ length: calendar.weeks }).map((_, weekIndex) => (
          <div key={weekIndex} className="flex min-w-0 flex-1 flex-col gap-0.5">
            {Array.from({ length: 7 }).map((_, weekday) => {
              const day = byWeek.get(weekIndex)?.get(weekday);

              if (!day) {
                return (
                  <div
                    key={weekday}
                    aria-hidden="true"
                    className="aspect-square w-full rounded-sm bg-transparent"
                  />
                );
              }

              return (
                <div
                  key={weekday}
                  title={formatTooltip(day)}
                  className={cn(
                    "aspect-square w-full rounded-sm transition-opacity hover:opacity-80",
                    LEVEL_CLASSES[day.level],
                  )}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-xs text-muted-foreground">
        <span>Less</span>
        {LEVEL_CLASSES.map((levelClass) => (
          <span
            key={levelClass}
            className={cn("h-2.5 w-2.5 rounded-sm", levelClass)}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

export function ContributionGraphSkeleton() {
  return (
    <aside
      aria-hidden="true"
      className="mx-auto w-full max-w-xl animate-pulse rounded-2xl border border-border bg-card p-6 shadow-sm lg:mx-0"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="h-3 w-32 rounded bg-muted" />
        <div className="h-5 w-20 rounded-full bg-muted" />
      </div>
      <div className="mt-5">
        <div className="h-3 w-24 rounded bg-muted" />
        <div className="mt-2 h-14 rounded bg-muted" />
      </div>
    </aside>
  );
}

export async function ContributionGraph() {
  const calendar = await getContributionCalendar();

  return (
    <aside
      aria-label="GitHub contribution graph"
      className="mx-auto w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-sm lg:mx-0"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <Github className="h-4 w-4 text-muted-foreground" />
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            GitHub activity
          </p>
        </div>
      </div>

      {calendar && calendar.days.length > 0 ? (
        <div className="mt-5">
          <Heatmap calendar={calendar} />
        </div>
      ) : (
        <div className="py-10 text-center">
          <p className="text-sm text-muted-foreground">
            The contribution graph is unavailable right now.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent-text hover:underline"
          >
            View GitHub profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </aside>
  );
}
