// components/planning/goal-table.tsx
"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react";
import type { Goal } from "./types";
import { GoalStatus } from "./goal-status";
import { GoalProgress } from "./goal-progress";

interface GoalTableProps {
  goals: Goal[];
  onEdit?: (goal: Goal) => void;
  onDelete?: (goal: Goal) => void;
}

const COLUMNS = ["Goal", "Annual Target", "Quarter", "Progress", "Status", "Updated"];

export function GoalTable({ goals, onEdit, onDelete }: GoalTableProps) {
  const router = useRouter();
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-205 text-sm">
          <caption className="sr-only">Annual goals and their quarterly progress</caption>

          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {COLUMNS.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-left font-semibold">{c}</th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {goals.map((g) => (
              <tr key={g.id} className="border-b transition-colors last:border-0 even:bg-muted/40 hover:bg-accent/50">
                <td className="max-w-xs px-4 py-3 font-medium">{g.title}</td>
                <td className="px-4 py-3 tabular-nums">{g.annualTarget}</td>
                <td className="px-4 py-3 tabular-nums">Q{g.quarter}</td>
                <td className="px-4 py-3"><GoalProgress value={g.progress} /></td>
                <td className="px-4 py-3"><GoalStatus status={g.status} /></td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{g.updatedAt}</td>
                <td className="px-4 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label={`Actions for ${g.title}`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => router.push(`/goals/${g.id}`)}>
                        <Eye className="mr-2 h-4 w-4" /> View
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => onEdit?.(g)}>
                        <Pencil className="mr-2 h-4 w-4" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onSelect={() => onDelete?.(g)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="border-t bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
        Showing {goals.length} {goals.length === 1 ? "goal" : "goals"}
      </p>
    </div>
  );
}
