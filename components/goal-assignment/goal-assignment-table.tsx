// components/goal-assignment/goal-assignment-table.tsx
"use client";

import { useRouter } from "next/navigation";
import { MoreHorizontal, Eye, Pencil, UserRoundCheck, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GoalProgress } from "@/components/planning/goal-progress";
import { formatDate } from "./data";
import { GoalAssignmentStatus } from "./goal-assignment-status";
import type { GoalAssignment } from "./types";

interface GoalAssignmentTableProps {
  assignments: GoalAssignment[];
  onEdit?: (assignment: GoalAssignment) => void;
  onReassign?: (assignment: GoalAssignment) => void;
  onDelete?: (assignment: GoalAssignment) => void;
}

const COLUMNS = [
  "Goal Name",
  "Assigned Officer",
  "Department",
  "Target",
  "Start Date",
  "Deadline",
  "Progress",
  "Status",
  "Updated",
];

export function GoalAssignmentTable({ assignments, onEdit, onReassign, onDelete }: GoalAssignmentTableProps) {
  const router = useRouter();
  const canManage = Boolean(onEdit || onReassign || onDelete);

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-205 text-sm">
          <caption className="sr-only">Goals assigned to officers and their progress</caption>

          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {COLUMNS.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-left font-semibold">{c}</th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((a) => (
              <tr key={a.id} className="border-b transition-colors last:border-0 even:bg-muted/40 hover:bg-accent/50">
                <td className="max-w-xs px-4 py-3 font-medium">{a.goalTitle}</td>
                <td className="px-4 py-3">{a.officerName}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.department}</td>
                <td className="px-4 py-3 tabular-nums">{a.target}</td>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums">{formatDate(a.startDate)}</td>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums">{formatDate(a.deadline)}</td>
                <td className="px-4 py-3"><GoalProgress value={a.progress} /></td>
                <td className="px-4 py-3"><GoalAssignmentStatus status={a.status} /></td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{a.updatedAt}</td>
                <td className="px-4 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label={`Actions for ${a.goalTitle}`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => router.push(`/assignments/${a.id}`)}>
                        <Eye className="mr-2 h-4 w-4" /> View
                      </DropdownMenuItem>
                      {onEdit && (
                        <DropdownMenuItem onSelect={() => onEdit(a)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                      )}
                      {onReassign && (
                        <DropdownMenuItem onSelect={() => onReassign(a)}>
                          <UserRoundCheck className="mr-2 h-4 w-4" /> Reassign officer
                        </DropdownMenuItem>
                      )}
                      {onDelete && (
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onSelect={() => onDelete(a)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Remove assignment
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="border-t bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
        Showing {assignments.length} {assignments.length === 1 ? "assignment" : "assignments"}
        {canManage ? "" : " assigned to you"}
      </p>
    </div>
  );
}
