// components/approvals/approval-summary.tsx

import { ClipboardCheck, CheckCircle, XCircle, RotateCcw } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeApprovals } from "@/lib/cdpms/approvals";
import type { ApprovalRow } from "./types";

export function ApprovalSummary({ rows }: { rows: ApprovalRow[] }) {
  const s = summarizeApprovals(rows);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Pending" value={String(s.pending)} description="Awaiting review" icon={ClipboardCheck} tone="gold" />
      <StatCard title="Approved" value={String(s.approved)} description="Counted in reports" icon={CheckCircle} tone="success" />
      <StatCard title="Returned" value={String(s.returned)} description="Sent back for changes" icon={RotateCcw} tone="info" />
      <StatCard title="Rejected" value={String(s.rejected)} description="Final decision" icon={XCircle} tone="danger" />
    </div>
  );
}
