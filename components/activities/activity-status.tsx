// components/activities/activity-status.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ActivityStatusValue } from "./types";

export const STATUS_STYLE: Record<ActivityStatusValue, string> = {
  Draft: "border-border bg-muted text-muted-foreground",
  Submitted: "border-warning/50 bg-gold/25 text-warning-ink",
  Returned: "border-info/30 bg-info/10 text-info",
  Approved: "border-success/30 bg-success/10 text-success",
  Rejected: "border-destructive/30 bg-destructive/10 text-destructive",
};

export function ActivityStatus({ status }: { status: ActivityStatusValue }) {
  return (
    <Badge variant="outline" className={cn("font-semibold", STATUS_STYLE[status])}>
      {status}
    </Badge>
  );
}
