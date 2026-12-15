// components/roles/roles-table.tsx

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Pencil, Copy, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { BuiltInTag, RoleStatusBadge } from "./role-status";
import type { RoleRow } from "./types";

interface RolesTableProps {
  rows: RoleRow[];
  selectedId: string;
  onSelect: (row: RoleRow) => void;
  onEdit?: (row: RoleRow) => void;
  onDuplicate?: (row: RoleRow) => void;
  onDelete?: (row: RoleRow) => void;
}

const COLUMNS = ["Role Name", "Description", "Users", "Permissions", "Created", "Status"];

export function RolesTable({ rows, selectedId, onSelect, onEdit, onDuplicate, onDelete }: RolesTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-205 text-sm">
          <caption className="sr-only">Roles. Select a row to see its details and permissions.</caption>

          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {COLUMNS.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-left font-semibold">{c}</th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => {
              const selected = r.id === selectedId;
              const blockedReason = r.builtIn ? "Built-in roles cannot be deleted" : r.users > 0 ? "Reassign this role's users first" : null;

              return (
                <tr
                  key={r.id}
                  aria-selected={selected}
                  className={cn(
                    "border-b transition-colors last:border-0 hover:bg-accent/50",
                    selected ? "bg-primary/5" : "even:bg-muted/40",
                  )}
                >
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onSelect(r)}
                      aria-label={`Show details for ${r.name}`}
                      className="text-left font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {r.name}
                    </button>
                    {r.builtIn && <BuiltInTag />}
                  </td>
                  <td className="max-w-xs px-4 py-3 text-muted-foreground">{r.description}</td>
                  <td className="px-4 py-3 tabular-nums">{r.users}</td>
                  <td className="px-4 py-3 tabular-nums">{r.permissions}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{r.createdDate}</td>
                  <td className="px-4 py-3"><RoleStatusBadge status={r.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label={`Actions for ${r.name}`}>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => onSelect(r)}>
                          <Eye className="mr-2 h-4 w-4" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => onEdit?.(r)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit Role
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => onDuplicate?.(r)}>
                          <Copy className="mr-2 h-4 w-4" /> Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          disabled={!!blockedReason}
                          title={blockedReason ?? undefined}
                          className="text-destructive focus:text-destructive"
                          onSelect={() => onDelete?.(r)}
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
    </div>
  );
}
