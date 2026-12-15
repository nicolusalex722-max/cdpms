// components/reports/reports-summary.tsx

import { FileText, Calendar, Clock, Archive } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeReports } from "@/lib/cdpms/reports";
import type { ReportRow } from "./types";

export function ReportsSummary({ reports }: { reports: ReportRow[] }) {
  const s = summarizeReports(reports);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Quarterly Reports" value={String(s.quarterly)} description="Generated" icon={FileText} tone="primary" />
      <StatCard title="Annual Reports" value={String(s.annual)} description="Generated" icon={Calendar} tone="info" />
      <StatCard title="Pending Reports" value={String(s.pending)} description="Awaiting completion" icon={Clock} tone="gold" />
      <StatCard title="Archived Reports" value={String(s.archived)} description="Stored" icon={Archive} tone="success" />
    </div>
  );
}
