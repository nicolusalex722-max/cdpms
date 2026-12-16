// components/approvals/approval-table.tsx

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CheckCircle, Eye, MoreHorizontal, Paperclip, RotateCcw, XCircle } from "lucide-react";
import { ApprovalStatusBadge } from "./approval-status";
import type { ApprovalAction, ApprovalRow, ApprovalStatus } from "./types";
import { APPROVAL_ACTIONS, validActionsFor } from "./types";

interface ApprovalTableProps {
  rows: ApprovalRow[];
  /** Whether the signed-in user may decide on this row */
  canReview: (row: ApprovalRow) => boolean;
  onView?: (row: ApprovalRow) => void;
  onStatusChange?: (row: ApprovalRow, status: ApprovalStatus) => void;
}

const ACTION_ICONS: Record<ApprovalAction, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  approve: CheckCircle,
  return: RotateCcw,
  reject: XCircle,
};

const COLUMNS = ["Activity", "Officer", "Quarter", "Result", "Evidence", "Submitted", "Status"];

export function ApprovalTable({ rows, canReview, onView, onStatusChange }: ApprovalTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-225 text-sm">
          <caption className="sr-only">Submitted activities awaiting or past review</caption>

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
                <td className="max-w-xs px-4 py-3 font-medium">{r.activity}</td>
                <td className="px-4 py-3">{r.officer}</td>
                <td className="px-4 py-3 tabular-nums">Q{r.quarter}</td>
                <td className="px-4 py-3 tabular-nums">
                  {r.quantity} <span className="text-muted-foreground">/ {r.target}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1.5 tabular-nums text-muted-foreground">
                    <Paperclip aria-hidden className="h-3.5 w-3.5" /> {r.evidence}
                    <span className="sr-only">files</span>
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{r.submittedDate}</td>
                <td className="px-4 py-3"><ApprovalStatusBadge status={r.status} /></td>
                <td className="px-4 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label={`Actions for ${r.activity}`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => onView?.(r)}>
                        <Eye className="mr-2 h-4 w-4" /> View Details
                      </DropdownMenuItem>
                      {canReview(r) && validActionsFor(r.status).length > 0 && (
                        <DropdownMenuSeparator />
                      )}
                      {canReview(r) &&
                        validActionsFor(r.status).map((action) => {
                          const def = APPROVAL_ACTIONS.find((a) => a.action === action)!;
                          const Icon = ACTION_ICONS[action];
                          return (
                            <DropdownMenuItem
                              key={action}
                              onSelect={() => onStatusChange?.(r, def.status)}
                            >
                              <Icon className="mr-2 h-4 w-4" /> {def.label}
                            </DropdownMenuItem>
                          );
                        })}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="border-t bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
        Showing {rows.length} {rows.length === 1 ? "submission" : "submissions"}
      </p>
    </div>
  );
}
