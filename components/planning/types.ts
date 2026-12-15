// components/planning/types.ts

export type Quarter = 1 | 2 | 3 | 4;

/** Renamed from `GoalStatus` so it no longer clashes with the <GoalStatus /> component. */
export type GoalStatusValue =
  | "completed"
  | "in-progress"
  | "overdue"
  | "not-started";

export const STATUS_LABEL: Record<GoalStatusValue, string> = {
  completed: "Completed",
  "in-progress": "In Progress",
  overdue: "Overdue",
  "not-started": "Not Started",
};

export interface QuarterResult {
  quarter: Quarter;
  target: number;
  actual: number;
}

export interface GoalHistoryEntry {
  action: string;
  date: string;
}

export interface Goal {
  id: string;
  title: string;
  /** e.g. "2025/2026" */
  fiscalYear: string;
  annualTarget: number;
  /** Quarter the goal is currently reported in */
  quarter: Quarter;
  /** 0–100+, derived from quarter results */
  progress: number;
  status: GoalStatusValue;
  updatedAt: string;
  quarters: QuarterResult[];
  history?: GoalHistoryEntry[];
  remarks?: string;
}

export interface GoalFormValues {
  title: string;
  annualTarget: number;
  quarter: Quarter;
  remarks?: string;
}

export interface GoalFilters {
  query: string;
  status: GoalStatusValue | "all";
  fiscalYear: string | "all";
  quarter: `${Quarter}` | "all";
}

export const FISCAL_YEARS = ["2025/2026", "2024/2025"] as const;

export const DEFAULT_FILTERS: GoalFilters = {
  query: "",
  status: "all",
  fiscalYear: "all",
  quarter: "all",
};
