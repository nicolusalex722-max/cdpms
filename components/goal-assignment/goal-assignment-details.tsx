// components/goal-assignment/goal-assignment-details.tsx
//
// Presentation-only component (mirrors GoalDetails / ActivityDetails):
// receives a resolved assignment plus its related activities and renders them.

import Link from "next/link";

import { ActivityStatus } from "@/components/activities/activity-status";
import type { Activity } from "@/components/activities/types";
import { Meter } from "@/components/dashboard/meter";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TONE_TEXT, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";
import { formatDate } from "./data";
import { GoalAssignmentStatus } from "./goal-assignment-status";
import type { AssignmentPriority, GoalAssignment } from "./types";

const PRIORITY_STYLE: Record<AssignmentPriority, string> = {
  High: "border-destructive/30 bg-destructive/10 text-destructive",
  Medium: "border-warning/50 bg-gold/25 text-warning-ink",
  Low: "border-border bg-muted text-muted-foreground",
};

interface GoalAssignmentDetailsProps {
  assignment: GoalAssignment;
  relatedActivities: Activity[];
}

export function GoalAssignmentDetails({ assignment: a, relatedActivities }: GoalAssignmentDetailsProps) {
  const achieved = Math.round((a.target * a.progress) / 100);

  return (
    <div className="space-y-6">
      <Card className="border-l-4 border-l-gold">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Assignment Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-lg font-semibold">{a.goalTitle}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              Status: <GoalAssignmentStatus status={a.status} />
            </span>
            <Badge variant="outline" className={cn("font-semibold", PRIORITY_STYLE[a.priority])}>
              {a.priority} priority
            </Badge>
            <span>Updated {a.updatedAt}</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Assigned Officer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p className="text-base font-semibold">{a.officerName}</p>
            <p className="text-muted-foreground">{a.department}</p>
            <p className="text-muted-foreground">Assigned by {a.assignedBy}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p><span className="text-muted-foreground">Start:</span> {formatDate(a.startDate)}</p>
            <p><span className="text-muted-foreground">Deadline:</span> {formatDate(a.deadline)}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Target</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold tabular-nums">{a.target}</p>
            <p className="mt-1 text-xs text-muted-foreground">{achieved} achieved so far</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={cn("text-3xl font-bold tabular-nums", TONE_TEXT[toneOf(a.progress)])}>
              {a.progress}%
            </p>
            <Meter value={a.progress} className="mt-3 h-3" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Related Activities</CardTitle>
        </CardHeader>
        <CardContent>
          {relatedActivities.length ? (
            <ul className="divide-y text-sm">
              {relatedActivities.map((act) => (
                <li key={act.id} className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0">
                  <div className="space-y-0.5">
                    <Link href={`/activities/${act.id}`} className="font-medium hover:underline">
                      Q{act.quarter} — {act.quantity} achieved
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {act.author} · Updated {act.updatedAt}
                    </p>
                  </div>
                  <ActivityStatus status={act.status} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No activities reported against this assignment yet.</p>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Status History</CardTitle>
          </CardHeader>
          <CardContent>
            {a.history.length ? (
              <ol className="relative space-y-4 border-l pl-4 text-sm">
                {a.history.map((h, i) => (
                  <li key={i} className="relative flex justify-between gap-3">
                    <span aria-hidden className="absolute -left-5.25 top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-card" />
                    <span>
                      {h.action}
                      {h.by ? <span className="text-muted-foreground"> · {h.by}</span> : null}
                    </span>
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
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{a.notes ?? "—"}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
