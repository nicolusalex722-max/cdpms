// components/planning/data.ts
//
// Planning data layer — mock goal data (replace with API / database results).
// Mirrors the Activities data pattern: list pages read `sampleGoals`,
// detail pages look a single goal up with `getGoal(id)`.

import { percent } from "@/lib/cdpms/report";
import type { Goal, Quarter, QuarterResult } from "./types";

type GoalSeed = {
  id: string;
  title: string;
  fiscalYear?: string;
  annualTarget: number;
  quarter: Quarter;
  status: Goal["status"];
  updatedAt: string;
  quarters: QuarterResult[];
  history?: Goal["history"];
  remarks?: string;
};

function build(g: GoalSeed): Goal {
  return {
    fiscalYear: "2025/2026",
    ...g,
    progress: percent(
      g.quarters.reduce((sum, q) => sum + q.actual, 0),
      g.annualTarget,
    ),
  };
}

const q = (quarter: Quarter, target: number, actual: number): QuarterResult => ({
  quarter,
  target,
  actual,
});

/** Sample data — replace with API / database results. */
export const sampleGoals: Goal[] = [
  build({
    id: "g1",
    title: "Kusajili vikundi vya uzalishaji mali",
    annualTarget: 40,
    quarter: 2,
    status: "in-progress",
    updatedAt: "08 Dec 2025",
    quarters: [q(1, 10, 10), q(2, 10, 9), q(3, 10, 0), q(4, 10, 0)],
    history: [
      { action: "Q2 actuals updated (9 groups)", date: "08 Dec 2025" },
      { action: "Q1 report approved", date: "12 Oct 2025" },
    ],
    remarks: "Vikundi 2 vinasubiri nyaraka.",
  }),
  build({
    id: "g2",
    title: "Kuandaa mpango kazi wa mwaka",
    annualTarget: 1,
    quarter: 1,
    status: "completed",
    updatedAt: "15 Jul 2025",
    quarters: [q(1, 1, 1), q(2, 0, 0), q(3, 0, 0), q(4, 0, 0)],
    history: [{ action: "Goal marked completed", date: "15 Jul 2025" }],
  }),
  build({
    id: "g3",
    title: "Kutoa mafunzo ya ujasiriamali kwa vijana",
    annualTarget: 12,
    quarter: 2,
    status: "in-progress",
    updatedAt: "02 Dec 2025",
    quarters: [q(1, 3, 3), q(2, 3, 3), q(3, 3, 0), q(4, 3, 0)],
  }),
  build({
    id: "g4",
    title: "Kufuatilia mikopo ya asilimia 10 ya halmashauri",
    annualTarget: 24,
    quarter: 2,
    status: "overdue",
    updatedAt: "28 Nov 2025",
    quarters: [q(1, 6, 6), q(2, 6, 3), q(3, 6, 0), q(4, 6, 0)],
    remarks: "Marejesho yamechelewa.",
  }),
  build({
    id: "g5",
    title: "Kusimamia miradi ya maendeleo ya vijiji",
    annualTarget: 16,
    quarter: 2,
    status: "overdue",
    updatedAt: "20 Nov 2025",
    quarters: [q(1, 4, 2), q(2, 4, 1), q(3, 4, 0), q(4, 4, 0)],
    remarks: "Upungufu wa fedha.",
  }),
  build({
    id: "g6",
    title: "Tathmini ya utekelezaji wa mwisho wa mwaka",
    annualTarget: 1,
    quarter: 4,
    status: "not-started",
    updatedAt: "01 Jul 2025",
    quarters: [q(1, 0, 0), q(2, 0, 0), q(3, 0, 0), q(4, 1, 0)],
  }),
];

/** Look up a single goal by id (mirrors `getActivity` in the Activities module). */
export function getGoal(goalId: string): Goal | undefined {
  return sampleGoals.find((g) => g.id === goalId);
}