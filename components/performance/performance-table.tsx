// components/performance/performance-table.tsx

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, FileText } from "lucide-react";
import { GoalProgress } from "@/components/planning/goal-progress";
import { GoalStatus } from "@/components/planning/goal-status";
import type { PerformanceRow } from "./types";

interface PerformanceTableProps {
  rows: PerformanceRow[];
  onView?: (row: PerformanceRow) => void;
  onOpenReport?: (row: PerformanceRow) => void;
}

const COLUMNS = ["Goal", "Annual Target", "Completed", "Quarter", "Progress", "Status", "Last Updated"];

export function PerformanceTable({ rows, onView, onOpenReport }: PerformanceTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-220 text-sm">
          <caption className="sr-only">Performance of each goal</caption>

          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {COLUMNS.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-left font-semibold">{c}</th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b transition-colors last:border-0 even:bg-muted/40 hover:bg-accent/50">
                <td className="max-w-xs px-4 py-3 font-medium">{r.goal}</td>
                <td className="px-4 py-3 tabular-nums">{r.annualTarget}</td>
                <td className="px-4 py-3 tabular-nums">{r.completed}</td>
                <td className="px-4 py-3 tabular-nums">Q{r.quarter}</td>
                <td className="px-4 py-3"><GoalProgress value={r.progress} /></td>
                <td className="px-4 py-3"><GoalStatus status={r.status} /></td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{r.updatedAt}</td>
                <td className="px-4 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label={`Actions for ${r.goal}`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => onView?.(r)}>
                        <Eye className="mr-2 h-4 w-4" /> View goal
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => onOpenReport?.(r)}>
                        <FileText className="mr-2 h-4 w-4" /> Quarterly report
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
        Showing {rows.length} {rows.length === 1 ? "goal" : "goals"}
      </p>
    </div>
  );
}
