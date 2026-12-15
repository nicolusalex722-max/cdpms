// components/planning/goal-details.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Meter } from "@/components/dashboard/meter";
import { TONE_TEXT, percent, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";
import type { Goal } from "./types";
import { GoalStatus } from "./goal-status";

interface GoalDetailsProps {
  goal: Goal;
}

export function GoalDetails({ goal }: GoalDetailsProps) {
  const totalActual = goal.quarters.reduce((s, q) => s + q.actual, 0);

  return (
    <div className="space-y-6">
      <Card className="border-l-4 border-l-gold">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Goal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-lg font-semibold">{goal.title}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              Status: <GoalStatus status={goal.status} />
            </span>
            <span>FY {goal.fiscalYear}</span>
            <span>Updated {goal.updatedAt}</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Annual Target</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold tabular-nums">{goal.annualTarget}</p>
            <p className="mt-1 text-xs text-muted-foreground">{totalActual} achieved so far</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Annual Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={cn("text-3xl font-bold tabular-nums", TONE_TEXT[toneOf(goal.progress)])}>
              {goal.progress}%
            </p>
            <Meter value={goal.progress} className="mt-3 h-3" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quarterly Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {goal.quarters.map((q) => {
              const p = percent(q.actual, q.target);
              return (
                <div
                  key={q.quarter}
                  className={cn("rounded-lg border p-3", q.quarter === goal.quarter && "border-primary ring-1 ring-primary/30")}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Quarter {q.quarter}</p>
                    <span className={cn("text-sm font-semibold tabular-nums", TONE_TEXT[toneOf(p)])}>{p}%</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                    Target {q.target} / Actual {q.actual}
                  </p>
                  <Meter value={p} className="mt-3" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
          </CardHeader>
          <CardContent>
            {goal.history?.length ? (
              <ol className="relative space-y-4 border-l pl-4 text-sm">
                {goal.history.map((h, i) => (
                  <li key={i} className="relative flex justify-between gap-3">
                    <span aria-hidden className="absolute -left-5.25 top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-card" />
                    <span>{h.action}</span>
                    <span className="shrink-0 text-muted-foreground">{h.date}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-muted-foreground">No activity recorded yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Remarks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{goal.remarks ?? "—"}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
