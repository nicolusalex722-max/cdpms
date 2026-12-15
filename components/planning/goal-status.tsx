// components/planning/goal-status.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { STATUS_LABEL, type GoalStatusValue } from "./types";

const STYLE: Record<GoalStatusValue, string> = {
  completed: "border-success/30 bg-success/10 text-success",
  "in-progress": "border-info/30 bg-info/10 text-info",
  overdue: "border-destructive/30 bg-destructive/10 text-destructive",
  "not-started": "border-border bg-muted text-muted-foreground",
};

export function GoalStatus({ status }: { status: GoalStatusValue }) {
  return (
    <Badge variant="outline" className={cn("font-semibold", STYLE[status])}>
      {STATUS_LABEL[status]}
    </Badge>
  );
}
