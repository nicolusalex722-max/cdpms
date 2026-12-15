// components/users/user-profile.tsx

import { Pencil } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Meter } from "@/components/dashboard/meter";
import { TONE_TEXT, toneOf } from "@/lib/cdpms/report";
import { fullName, userInitials } from "@/lib/cdpms/users";
import { cn } from "@/lib/utils";
import { UserRoleBadge } from "./user-role-badge";
import { UserStatusBadge } from "./user-status-badge";
import type { UserRow } from "./types";

interface UserProfileProps {
  user: UserRow | null;
  onOpenChange: (open: boolean) => void;
  onEdit: (user: UserRow) => void;
}

export function UserProfile({ user, onOpenChange, onEdit }: UserProfileProps) {
  return (
    <Dialog open={!!user} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        {user && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-4 pr-6">
                <Avatar className="h-14 w-14">
                  <AvatarFallback className="bg-primary text-lg font-semibold text-primary-foreground">
                    {userInitials(user)}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1.5">
                  <DialogTitle>{fullName(user)}</DialogTitle>
                  <DialogDescription>
                    {user.position}, {user.department}
                  </DialogDescription>
                  <div className="flex flex-wrap gap-2">
                    <UserRoleBadge role={user.role} />
                    <UserStatusBadge status={user.status} />
                  </div>
                </div>
              </div>
            </DialogHeader>

            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              <Item label="Employee ID" value={user.employeeId} />
              <Item label="Email" value={user.email} />
              <Item label="Phone" value={user.phone} />
              <Item label="Office" value={user.office} />
              <Item label="Date joined" value={user.dateJoined} />
              <Item label="Last login" value={user.lastLogin} />
            </dl>

            <Separator />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Assigned goals</p>
                <p className="mt-1 text-2xl font-bold tabular-nums">{user.assignedGoals}</p>
              </div>

              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Performance score</p>
                {user.score === null ? (
                  <p className="mt-1 text-sm text-muted-foreground">Not scored</p>
                ) : (
                  <>
                    <p className={cn("mt-1 text-2xl font-bold tabular-nums", TONE_TEXT[toneOf(user.score)])}>
                      {user.score}%
                    </p>
                    <Meter value={user.score} className="mt-2" />
                  </>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <Button variant="outline" onClick={() => onEdit(user)}>
                <Pencil className="mr-2 h-4 w-4" /> Edit User
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="wrap-break-word font-medium">{value}</dd>
    </div>
  );
}
