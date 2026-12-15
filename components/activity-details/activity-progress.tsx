// components/activity-details/activity-progress.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Meter } from "@/components/dashboard/meter";
import { goalOf, quarterTarget, reportCompleteness } from "@/lib/cdpms/activities";
import { TONE_TEXT, percent, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";
import type { Activity } from "@/components/activities/types";

export function ActivityProgress({ activity: a }: { activity: Activity }) {
  const annual = goalOf(a.goalId)?.progress ?? 0;
  const quarter = percent(a.quantity, quarterTarget(a.goalId, a.quarter));
  const completeness = reportCompleteness(a);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Progress</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        <Row label="Annual Progress" value={annual} note="Approved results so far against the yearly target" />
        <Row label="Quarter Progress" value={quarter} note={`Reported this quarter against the Quarter ${a.quarter} target`} />
        <Row
          label="Report Completeness"
          value={completeness.percent}
          note={completeness.missing.length ? `Still missing: ${completeness.missing.join(", ")}` : "Every section is filled in"}
        />
      </CardContent>
    </Card>
  );
}

function Row({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-medium">{label}</p>
        <p className={cn("text-sm font-semibold tabular-nums", TONE_TEXT[toneOf(value)])}>{value}%</p>
      </div>
      <Meter value={value} />
      <p className="text-xs text-muted-foreground">{note}</p>
    </div>
  );
}
