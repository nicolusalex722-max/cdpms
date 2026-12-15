// components/roles/assigned-users.tsx

import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserStatusBadge } from "@/components/users/user-status-badge";
import { fullName, userInitials } from "@/lib/cdpms/users";
import type { UserRow } from "@/components/users/types";

export function AssignedUsers({ users }: { users: UserRow[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Assigned Users ({users.length})</CardTitle>
        <Button variant="outline" size="sm" asChild>
          <Link href="/users">Manage in Users</Link>
        </Button>
      </CardHeader>

      <CardContent>
        {users.length === 0 ? (
          <p className="text-sm text-muted-foreground">No users have this role yet.</p>
        ) : (
          <ul className="space-y-3">
            {users.map((u) => (
              <li key={u.id} className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                    {userInitials(u)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{fullName(u)}</p>
                  <p className="truncate text-xs text-muted-foreground">{u.department}, {u.position}</p>
                </div>
                <UserStatusBadge status={u.status} />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
