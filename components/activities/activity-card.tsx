// components/activities/activity-card.tsx

import { Paperclip } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/dashboard/meter";
import { quarterTarget } from "@/lib/cdpms/activities";
import { percent } from "@/lib/cdpms/report";
import { ActivityStatus } from "./activity-status";
import type { Activity } from "./types";

interface ActivityCardProps {
  activity: Activity;
  onView?: (a: Activity) => void;
}

/** Compact version of a table row, used on small screens. */
export function ActivityCard({ activity: a, onView }: ActivityCardProps) {
  const target = quarterTarget(a.goalId, a.quarter);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-start justify-between gap-3 text-base">
          <span>{a.goal}</span>
          <ActivityStatus status={a.status} />
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Quarter {a.quarter}</span>
          <span className="tabular-nums">{a.quantity} of {target}</span>
        </div>
        <Meter value={percent(a.quantity, target)} />

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Paperclip aria-hidden className="h-3.5 w-3.5" /> {a.attachments} &middot; Updated {a.updatedAt}
          </span>
          <Button size="sm" variant="outline" onClick={() => onView?.(a)}>View Details</Button>
        </div>
      </CardContent>
    </Card>
  );
}
