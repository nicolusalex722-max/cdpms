// components/reports/report-status.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ReportStatus } from "./types";

const STYLE: Record<ReportStatus, string> = {
  Completed: "border-success/30 bg-success/10 text-success",
  Pending: "border-warning/50 bg-gold/25 text-warning-ink",
  Archived: "border-border bg-muted text-muted-foreground",
};

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  return (
    <Badge variant="outline" className={cn("font-semibold", STYLE[status])}>
      {status}
    </Badge>
  );
}
