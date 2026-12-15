// components/users/user-card.tsx

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { fullName, userInitials } from "@/lib/cdpms/users";
import { UserRoleBadge } from "./user-role-badge";
import type { UserRow } from "./types";

/** Compact user tile, e.g. for mobile lists or team views. */
export function UserCard({ user }: { user: UserRow }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-primary/10 font-semibold text-primary">
            {userInitials(user)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 space-y-1">
          <p className="truncate font-medium">{fullName(user)}</p>
          <p className="truncate text-xs text-muted-foreground">{user.department}</p>
          <UserRoleBadge role={user.role} />
        </div>
      </CardContent>
    </Card>
  );
}
