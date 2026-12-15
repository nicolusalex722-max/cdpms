// components/users/user-role-badge.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { UserRole } from "./types";

const STYLE: Record<UserRole, string> = {
  Administrator: "border-primary/30 bg-primary/10 text-primary",
  Supervisor: "border-warning/50 bg-gold/25 text-warning-ink",
  "Community Development Officer": "border-info/30 bg-info/10 text-info",
  "Data Entry Officer": "border-border bg-secondary text-secondary-foreground",
  Viewer: "border-border bg-muted text-muted-foreground",
};

export function UserRoleBadge({ role }: { role: UserRole }) {
  return (
    <Badge variant="outline" className={cn("whitespace-nowrap font-semibold", STYLE[role])}>
      {role}
    </Badge>
  );
}
