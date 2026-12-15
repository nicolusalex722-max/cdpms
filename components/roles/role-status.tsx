// components/roles/role-status.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { RoleStatus } from "./types";

export function RoleStatusBadge({ status }: { status: RoleStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-semibold",
        status === "Active" ? "border-success/30 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground",
      )}
    >
      {status}
    </Badge>
  );
}

export function BuiltInTag() {
  return (
    <span className="ml-2 rounded bg-secondary px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-secondary-foreground">
      Built-in
    </span>
  );
}
