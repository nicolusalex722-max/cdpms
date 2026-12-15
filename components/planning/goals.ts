// import { percent } from "@/lib/cdpms/report";
// import {
//   DEFAULT_FILTERS,
//   type Goal,
//   type GoalFilters,
//   type GoalFormValues,
//   type GoalStatusValue,
//   type Quarter,
//   type QuarterResult,
// } from "@/components/planning/types";

// export const goalProgress = (annualTarget: number, quarters: QuarterResult[]) =>
//   percent(
//     quarters.reduce((sum, q) => sum + q.actual, 0),
//     annualTarget,
//   );

// export function summarizeGoals(goals: Goal[]) {
//   const count = (s: GoalStatusValue) => goals.filter((g) => g.status === s).length;
//   return {
//     annual: goals.length,
//     completed: count("completed"),
//     inProgress: count("in-progress"),
//     overdue: count("overdue"),
//   };
// }

// export const isFiltered = (f: GoalFilters) =>
//   (Object.keys(DEFAULT_FILTERS) as (keyof GoalFilters)[]).some(
//     (k) => f[k] !== DEFAULT_FILTERS[k],
//   );

// export function filterGoals(goals: Goal[], f: GoalFilters) {
//   const q = (f.query ?? "").trim().toLowerCase();
//   return goals.filter(
//     (g) =>
//       (!q || g.title.toLowerCase().includes(q)) &&
//       (f.status === "all" || g.status === f.status) &&
//       (f.fiscalYear === "all" || g.fiscalYear === f.fiscalYear) &&
//       (f.quarter === "all" || String(g.quarter) === f.quarter),
//   );
// }

// /** Splits an annual target evenly across four quarters (remainder goes to Q4). */
// export function splitTarget(annualTarget: number): QuarterResult[] {
//   // Guard against negative / NaN / Infinity targets (e.g. programmatic
//   // callers bypassing form validation): they would otherwise produce
//   // negative quarter targets or NaN in Q4.
//   const total = Number.isFinite(annualTarget) ? Math.max(0, annualTarget) : 0;
//   const base = Math.floor(total / 4);
//   return ([1, 2, 3, 4] as Quarter[]).map((quarter) => ({
//     quarter,
//     target: quarter === 4 ? total - base * 3 : base,
//     actual: 0,
//   }));
// }

// export function createGoal(values: GoalFormValues): Goal {
//   const today = new Date().toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });

//   // Keep the stored target consistent with `splitTarget()` (which clamps
//   // invalid values), and fall back if `crypto.randomUUID` is unavailable
//   // (insecure contexts / older browsers throw on access).
//   const annualTarget = Number.isFinite(values.annualTarget)
//     ? Math.max(0, values.annualTarget)
//     : 0;

//   return {
//     id:
//       typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
//         ? crypto.randomUUID()
//         : `g${Date.now()}-${Math.random().toString(36).slice(2)}`,
//     title: values.title,
//     fiscalYear: "2025/2026",
//     annualTarget,
//     quarter: values.quarter,
//     progress: 0,
//     status: "not-started",
//     updatedAt: today,
//     quarters: splitTarget(annualTarget),
//     history: [{ action: "Goal created", date: today }],
//     remarks: values.remarks,
//   };
// }

// function build({
//   fiscalYear = "2025/2026",
//   ...rest
// }: Omit<Goal, "progress" | "fiscalYear"> & { fiscalYear?: string }): Goal {
//   // Destructuring (vs. `{ fiscalYear: "2025/2026", ...g }`) ensures an
//   // explicit `fiscalYear: undefined` cannot overwrite the default.
//   return {
//     ...rest,
//     fiscalYear,
//     progress: goalProgress(rest.annualTarget, rest.quarters),
//   };
// }

// const q = (quarter: Quarter, target: number, actual: number): QuarterResult => ({
//   quarter,
//   target,
//   actual,
// });

// /** Sample data — replace with API / database results. */
// export const sampleGoals: Goal[] = [
//   build({
//     id: "g1",
//     title: "Kusajili vikundi vya uzalishaji mali",
//     annualTarget: 40,
//     quarter: 2,
//     status: "in-progress",
//     updatedAt: "08 Dec 2025",
//     quarters: [q(1, 10, 10), q(2, 10, 9), q(3, 10, 0), q(4, 10, 0)],
//     history: [
//       { action: "Q2 actuals updated (9 groups)", date: "08 Dec 2025" },
//       { action: "Q1 report approved", date: "12 Oct 2025" },
//     ],
//     remarks: "Vikundi 2 vinasubiri nyaraka.",
//   }),
//   build({
//     id: "g2",
//     title: "Kuandaa mpango kazi wa mwaka",
//     annualTarget: 1,
//     quarter: 1,
//     status: "completed",
//     updatedAt: "15 Jul 2025",
//     quarters: [q(1, 1, 1), q(2, 0, 0), q(3, 0, 0), q(4, 0, 0)],
//     history: [{ action: "Goal marked completed", date: "15 Jul 2025" }],
//   }),
//   build({
//     id: "g3",
//     title: "Kutoa mafunzo ya ujasiriamali kwa vijana",
//     annualTarget: 12,
//     quarter: 2,
//     status: "in-progress",
//     updatedAt: "02 Dec 2025",
//     quarters: [q(1, 3, 3), q(2, 3, 3), q(3, 3, 0), q(4, 3, 0)],
//   }),
//   build({
//     id: "g4",
//     title: "Kufuatilia mikopo ya asilimia 10 ya halmashauri",
//     annualTarget: 24,
//     quarter: 2,
//     status: "overdue",
//     updatedAt: "28 Nov 2025",
//     quarters: [q(1, 6, 6), q(2, 6, 3), q(3, 6, 0), q(4, 6, 0)],
//     remarks: "Marejesho yamechelewa.",
//   }),
//   build({
//     id: "g5",
//     title: "Kusimamia miradi ya maendeleo ya vijiji",
//     annualTarget: 16,
//     quarter: 2,
//     status: "overdue",
//     updatedAt: "20 Nov 2025",
//     quarters: [q(1, 4, 2), q(2, 4, 1), q(3, 4, 0), q(4, 4, 0)],
//     remarks: "Upungufu wa fedha.",
//   }),
//   build({
//     id: "g6",
//     title: "Tathmini ya utekelezaji wa mwisho wa mwaka",
//     annualTarget: 1,
//     quarter: 4,
//     status: "not-started",
//     updatedAt: "01 Jul 2025",
//     quarters: [q(1, 0, 0), q(2, 0, 0), q(3, 0, 0), q(4, 1, 0)],
//   }),
// ];
