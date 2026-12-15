// components/supervisor-dashboard/pending-approvals.tsx

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApprovalStatusBadge } from "@/components/approvals/approval-status";
import type { ApprovalRow } from "@/components/approvals/types";

interface PendingApprovalsProps {
  rows: ApprovalRow[];
  /** Whether the signed-in user may decide on this one (supervisors, not on their own work) */
  canReview: (id: string) => boolean;
  onReview: (id: string) => void;
}

const COLUMNS = ["Officer", "Activity", "Quarter", "Submitted", "Status"];

export function PendingApprovals({ rows, canReview, onReview }: PendingApprovalsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Pending Approvals ({rows.length})</CardTitle>
        <Button size="sm" variant="outline" asChild>
          <Link href="/approvals">View All</Link>
        </Button>
      </CardHeader>

      <CardContent>
        {rows.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-8 text-center text-sm text-muted-foreground">
            <CheckCircle2 aria-hidden className="h-8 w-8 text-success" />
            Nothing is waiting for review.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-140 text-sm">
              <caption className="sr-only">Submissions waiting for review</caption>
              <thead>
                <tr className="bg-secondary text-secondary-foreground">
                  {COLUMNS.map((c) => (
                    <th key={c} scope="col" className="px-3 py-2 text-left font-semibold">{c}</th>
                  ))}
                  <th scope="col" className="px-3 py-2 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b last:border-0 hover:bg-accent/50">
                    <td className="px-3 py-2.5">{r.officer}</td>
                    <td className="max-w-56 px-3 py-2.5 font-medium">{r.activity}</td>
                    <td className="px-3 py-2.5 tabular-nums">Q{r.quarter}</td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-muted-foreground">{r.submittedDate}</td>
                    <td className="px-3 py-2.5"><ApprovalStatusBadge status={r.status} /></td>
                    <td className="px-3 py-2.5 text-right">
                      {canReview(r.id) ? (
                        <Button size="sm" onClick={() => onReview(r.id)}>Review</Button>
                      ) : (
                        <Button size="sm" variant="outline" asChild>
                          <Link href="/approvals">View</Link>
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
