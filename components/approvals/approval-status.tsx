// components/approvals/approval-status.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ApprovalStatus } from "./types";

const STYLE: Record<ApprovalStatus, string> = {
  Pending: "border-warning/50 bg-gold/25 text-warning-ink",
  Approved: "border-success/30 bg-success/10 text-success",
  Returned: "border-info/30 bg-info/10 text-info",
  Rejected: "border-destructive/30 bg-destructive/10 text-destructive",
};

export function ApprovalStatusBadge({ status }: { status: ApprovalStatus }) {
  return (
    <Badge variant="outline" className={cn("font-semibold", STYLE[status])}>
      {status}
    </Badge>
  );
}
