// components/performance/performance-summary.tsx

import { Target, CheckCircle, Activity, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { CURRENT_QUARTER, summarizePerformance } from "@/lib/cdpms/performance";
import type { PerformanceRow } from "./types";

export function PerformanceSummary({ rows }: { rows: PerformanceRow[] }) {
  const s = summarizePerformance(rows);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Overall Performance" value={`${s.overall}%`} description="Average annual progress, FY 2025/2026" icon={Target} tone="primary" />
      <StatCard title="Quarter Attainment" value={`${s.quarterAttainment}%`} description={`Quarter ${CURRENT_QUARTER} against target`} icon={TrendingUp} tone="gold" />
      <StatCard title="Completed Goals" value={`${s.completed} / ${s.total}`} description="100% achieved" icon={CheckCircle} tone="success" />
      <StatCard title="Active Goals" value={String(s.active)} description={`${s.overdue} overdue`} icon={Activity} tone="info" />
    </div>
  );
}
