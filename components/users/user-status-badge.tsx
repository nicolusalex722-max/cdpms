// components/users/user-status-badge.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { UserStatus } from "./types";

const STYLE: Record<UserStatus, string> = {
  Active: "border-success/30 bg-success/10 text-success",
  Inactive: "border-border bg-muted text-muted-foreground",
  Suspended: "border-destructive/30 bg-destructive/10 text-destructive",
  Pending: "border-warning/50 bg-gold/25 text-warning-ink",
};

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return (
    <Badge variant="outline" className={cn("font-semibold", STYLE[status])}>
      {status}
    </Badge>
  );
}
