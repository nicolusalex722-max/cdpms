// components/users/users-table.tsx

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Pencil, KeyRound, UserX, UserCheck, Trash2 } from "lucide-react";
import { currentUser } from "@/lib/cdpms/user";
import { fullName, userInitials } from "@/lib/cdpms/users";
import { UserRoleBadge } from "./user-role-badge";
import { UserStatusBadge } from "./user-status-badge";
import type { UserRow } from "./types";

interface UsersTableProps {
  users: UserRow[];
  onView?: (user: UserRow) => void;
  onEdit?: (user: UserRow) => void;
  onResetPassword?: (user: UserRow) => void;
  onToggleStatus?: (user: UserRow) => void;
  onDelete?: (user: UserRow) => void;
}

const COLUMNS = ["User", "Employee ID", "Department", "Role", "Contact", "Status", "Last Login"];

export function UsersTable({ users, onView, onEdit, onResetPassword, onToggleStatus, onDelete }: UsersTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-205 text-sm">
          <caption className="sr-only">System users</caption>

          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {COLUMNS.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-left font-semibold">{c}</th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => {
              const self = u.employeeId === currentUser.employeeId;

              return (
                <tr key={u.id} className="border-b transition-colors last:border-0 even:bg-muted/40 hover:bg-accent/50">
                  <td className="max-w-xs px-4 py-3 font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                          {userInitials(u)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {fullName(u)}
                          {self && <span className="ml-2 rounded bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">YOU</span>}
                        </p>
                        <p className="text-xs text-muted-foreground">{u.position}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 tabular-nums">{u.employeeId}</td>
                  <td className="px-4 py-3">{u.department}</td>
                  <td className="px-4 py-3"><UserRoleBadge role={u.role} /></td>
                  <td className="px-4 py-3">
                    <p>{u.email}</p>
                    <p className="text-xs text-muted-foreground tabular-nums">{u.phone}</p>
                  </td>
                  <td className="px-4 py-3"><UserStatusBadge status={u.status} /></td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{u.lastLogin}</td>
                  <td className="px-4 py-3 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label={`Actions for ${fullName(u)}`}>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => onView?.(u)}>
                          <Eye className="mr-2 h-4 w-4" /> View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => onEdit?.(u)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit User
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => onResetPassword?.(u)}>
                          <KeyRound className="mr-2 h-4 w-4" /> Reset Password
                        </DropdownMenuItem>

                        {u.status !== "Pending" && (
                          <DropdownMenuItem disabled={self} onSelect={() => onToggleStatus?.(u)}>
                            {u.status === "Active" ? (
                              <><UserX className="mr-2 h-4 w-4" /> Deactivate</>
                            ) : (
                              <><UserCheck className="mr-2 h-4 w-4" /> Activate</>
                            )}
                          </DropdownMenuItem>
                        )}

                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          disabled={self}
                          className="text-destructive focus:text-destructive"
                          onSelect={() => onDelete?.(u)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="border-t bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
        Showing {users.length} {users.length === 1 ? "user" : "users"}
      </p>
    </div>
  );
}
