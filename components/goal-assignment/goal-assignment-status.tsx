// components/goal-assignment/goal-assignment-status.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ASSIGNMENT_STATUS_LABEL, type AssignmentStatusValue } from "./types";

const STYLE: Record<AssignmentStatusValue, string> = {
  assigned: "border-border bg-muted text-muted-foreground",
  "in-progress": "border-info/30 bg-info/10 text-info",
  completed: "border-success/30 bg-success/10 text-success",
  overdue: "border-destructive/30 bg-destructive/10 text-destructive",
};

export function GoalAssignmentStatus({ status }: { status: AssignmentStatusValue }) {
  return (
    <Badge variant="outline" className={cn("font-semibold", STYLE[status])}>
      {ASSIGNMENT_STATUS_LABEL[status]}
    </Badge>
  );
}
