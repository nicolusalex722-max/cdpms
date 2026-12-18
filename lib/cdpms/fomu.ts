// lib/cdpms/fomu.ts
//
// Fomu Na. 3 rows, derived from the planning goals so the form, the Goals page,
// Performance and Reports can never disagree.

import { sampleGoals } from "./goals";
import { CURRENT_QUARTER } from "./performance";
import type { Goal } from "@/components/planning/types";
import type { ActivityTarget } from "./report";

/**
 * One row per goal that has a target in the given quarter.
 * `annualActual` is cumulative up to and including that quarter.
 * TODO: count only approved activity results once approvals feed the goal actuals.
 */
export function fomuRows(quarter: number = CURRENT_QUARTER, goals: Goal[] = sampleGoals): ActivityTarget[] {
  return goals.flatMap((g) => {
    const q = g.quarters.find((x) => x.quarter === quarter);
    if (!q || q.target === 0) return [];

    return [
      {
        id: g.id,
        activity: g.title,
        annualTarget: g.annualTarget,
        quarterTarget: q.target,
        quarterActual: q.actual,
        annualActual: g.quarters.filter((x) => x.quarter <= quarter).reduce((sum, x) => sum + x.actual, 0),
        remarks: g.remarks,
      },
    ];
  });
}

/** "Q2" or "Annual" to the quarter number the form should show. */
export const quarterNumber = (label: string) => (label.startsWith("Q") ? Number(label.slice(1)) : 4);
