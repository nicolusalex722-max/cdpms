// components/performance/types.ts

import type { GoalStatusValue } from "@/components/planning/types";

export type PerfStatus = "Outstanding" | "Excellent" | "Good" | "Needs Improvement";

export interface PerformanceRow {
  id: string;
  goal: string;
  annualTarget: number;
  completed: number;
  quarter: 1 | 2 | 3 | 4;
  progress: number;
  status: GoalStatusValue;
  updatedAt: string;
}

export interface RankingRow {
  rank: number;
  officer: string;
  department: string;
  score: number;
  status: PerfStatus;
  /** Highlights the signed-in officer's row */
  isYou?: boolean;
}

export interface QuarterProgress {
  number: 1 | 2 | 3 | 4;
  quarter: string;
  /** Average attainment across goals with a target in this quarter */
  progress: number;
  /** Goals that met their quarter target */
  completed: number;
  remaining: number;
  status: "Target met" | "On track" | "Behind" | "Upcoming";
}

export interface TrendPoint {
  month: string;
  /** Cumulative actual %, null for months not yet reported */
  actual: number | null;
  /** Cumulative planned % */
  target: number;
}

export interface PerformanceFilters {
  query: string;
  quarter: "all" | "1" | "2" | "3" | "4";
  status: GoalStatusValue | "all";
}

export const DEFAULT_PERFORMANCE_FILTERS: PerformanceFilters = {
  query: "",
  quarter: "all",
  status: "all",
};
