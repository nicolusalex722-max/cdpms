import { percent } from "./report";
import {
  DEFAULT_FILTERS,
  type Goal,
  type GoalFilters,
  type GoalFormValues,
  type GoalStatusValue,
  type Quarter,
  type QuarterResult,
} from "@/components/planning/types";

export const goalProgress = (annualTarget: number, quarters: QuarterResult[]) =>
  percent(
    quarters.reduce((sum, q) => sum + q.actual, 0),
    annualTarget,
  );

export function summarizeGoals(goals: Goal[]) {
  const count = (s: GoalStatusValue) => goals.filter((g) => g.status === s).length;
  return {
    annual: goals.length,
    completed: count("completed"),
    inProgress: count("in-progress"),
    overdue: count("overdue"),
  };
}

export const isFiltered = (f: GoalFilters) =>
  (Object.keys(DEFAULT_FILTERS) as (keyof GoalFilters)[]).some(
    (k) => f[k] !== DEFAULT_FILTERS[k],
  );

export function filterGoals(goals: Goal[], f: GoalFilters) {
  const q = f.query.trim().toLowerCase();
  return goals.filter(
    (g) =>
      (!q || g.title.toLowerCase().includes(q)) &&
      (f.status === "all" || g.status === f.status) &&
      (f.fiscalYear === "all" || g.fiscalYear === f.fiscalYear) &&
      (f.quarter === "all" || String(g.quarter) === f.quarter),
  );
}

/** Splits an annual target evenly across four quarters (remainder goes to Q4). */
export function splitTarget(annualTarget: number): QuarterResult[] {
  const base = Math.floor(annualTarget / 4);
  return ([1, 2, 3, 4] as Quarter[]).map((quarter) => ({
    quarter,
    target: quarter === 4 ? annualTarget - base * 3 : base,
    actual: 0,
  }));
}

export function createGoal(values: GoalFormValues): Goal {
  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return {
    id: crypto.randomUUID(),
    title: values.title,
    fiscalYear: "2025/2026",
    annualTarget: values.annualTarget,
    quarter: values.quarter,
    progress: 0,
    status: "not-started",
    updatedAt: today,
    quarters: splitTarget(values.annualTarget),
    history: [{ action: "Goal created", date: today }],
    remarks: values.remarks,
  };
}


// Mock goal data now lives in the planning data layer; re-exported here
// so existing consumers (activities, performance, supervisor, reports) keep working.
export { sampleGoals } from "@/components/planning/data";
