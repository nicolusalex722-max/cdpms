// lib/cdpms/performance.ts

import { percent } from "./report";
import { sampleGoals } from "./goals";
import {
  DEFAULT_PERFORMANCE_FILTERS,
  type PerfStatus,
  type PerformanceFilters,
  type PerformanceRow,
  type QuarterProgress,
  type RankingRow,
  type TrendPoint,
} from "@/components/performance/types";

/** Quarter currently being reported (Q2 = Oct–Dec). */
export const CURRENT_QUARTER = 2;

const avg = (xs: number[]) =>
  xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : 0;

export const ratingOf = (score: number): PerfStatus =>
  score >= 90 ? "Outstanding" : score >= 80 ? "Excellent" : score >= 65 ? "Good" : "Needs Improvement";

/** One source of truth: performance rows are derived from the planning goals. */
export const performanceRows: PerformanceRow[] = sampleGoals.map((g) => ({
  id: g.id,
  goal: g.title,
  annualTarget: g.annualTarget,
  completed: g.quarters.reduce((s, q) => s + q.actual, 0),
  quarter: g.quarter,
  progress: g.progress,
  status: g.status,
  updatedAt: g.updatedAt,
}));

/** Per-quarter attainment. Averages percentages (not raw counts) because goals use different units. */
export const quarterProgress: QuarterProgress[] = ([1, 2, 3, 4] as const).map((n) => {
  const items = sampleGoals
    .map((g) => g.quarters.find((q) => q.quarter === n))
    .filter((q): q is NonNullable<typeof q> => !!q && q.target > 0);

  const progress = avg(items.map((q) => percent(q.actual, q.target)));
  const completed = items.filter((q) => q.actual >= q.target).length;

  return {
    number: n,
    quarter: `Quarter ${n}`,
    progress,
    completed,
    remaining: items.length - completed,
    status:
      n > CURRENT_QUARTER ? "Upcoming" : progress >= 100 ? "Target met" : progress >= 75 ? "On track" : "Behind",
  };
});

export function summarizePerformance(rows: PerformanceRow[]) {
  return {
    overall: avg(rows.map((r) => Math.min(r.progress, 100))),
    quarterAttainment: quarterProgress[CURRENT_QUARTER - 1].progress,
    completed: rows.filter((r) => r.status === "completed").length,
    active: rows.filter((r) => r.status === "in-progress" || r.status === "overdue").length,
    overdue: rows.filter((r) => r.status === "overdue").length,
    total: rows.length,
  };
}

export const isPerformanceFiltered = (f: PerformanceFilters) =>
  (Object.keys(DEFAULT_PERFORMANCE_FILTERS) as (keyof PerformanceFilters)[]).some(
    (k) => f[k] !== DEFAULT_PERFORMANCE_FILTERS[k],
  );

export function filterPerformance(rows: PerformanceRow[], f: PerformanceFilters) {
  const q = f.query.trim().toLowerCase();
  return rows.filter(
    (r) =>
      (!q || r.goal.toLowerCase().includes(q)) &&
      (f.quarter === "all" || String(r.quarter) === f.quarter) &&
      (f.status === "all" || r.status === f.status),
  );
}

const officers: Omit<RankingRow, "rank" | "status">[] = [
  { officer: "A. Mwamba", department: "Community Development", score: 95 },
  { officer: "B. Kileo", department: "Health", score: 88 },
  { officer: "Nicolaus Zilibanda", department: "Community Development", score: 81, isYou: true },
  { officer: "C. Nuru", department: "Education", score: 76 },
  { officer: "D. Juma", department: "Agriculture", score: 58 },
];

/** Sample composite scores — replace with real scoring from your API. */
export const rankingRows: RankingRow[] = [...officers]
  .sort((a, b) => b.score - a.score)
  .map((o, i) => ({ ...o, rank: i + 1, status: ratingOf(o.score) }));

/** Financial year Jul–Jun. Planned is cumulative and linear; actual stops at the last reported month. */
const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const actuals = [7, 15, 24, 32, 40, 47];

export const trendData: TrendPoint[] = months.map((month, i) => ({
  month,
  actual: actuals[i] ?? null,
  target: Math.round(((i + 1) / 12) * 100),
}));
