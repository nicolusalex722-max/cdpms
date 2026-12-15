// components/activity-details/activity-approval.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityStatus } from "@/components/activities/activity-status";
import { reviewInfo } from "@/lib/cdpms/activities";
import type { Activity } from "@/components/activities/types";

export function ActivityApproval({ activity: a }: { activity: Activity }) {
  const info = reviewInfo(a);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Approval Information</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Status</span>
          <ActivityStatus status={a.status} />
        </div>

        {a.status === "Draft" && <p className="text-muted-foreground">This report has not been submitted yet.</p>}
        {a.status === "Submitted" && <p className="text-muted-foreground">Waiting for a supervisor to review it.</p>}

        {info && (
          <dl className="space-y-3 border-t pt-4">
            <Item label="Supervisor">{info.reviewer}</Item>
            <Item label="Decision date">{info.date}</Item>
          </dl>
        )}

        {a.reviewerComment && (
          <div className="rounded-lg border bg-muted/40 px-3 py-2">
            <p className="text-xs font-semibold text-muted-foreground">Reviewer comments</p>
            <p className="mt-1">{a.reviewerComment}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}
