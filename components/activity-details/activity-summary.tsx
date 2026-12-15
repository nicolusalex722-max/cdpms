// components/activity-details/activity-summary.tsx

import { Target, CheckCircle, Percent, Flag } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { goalOf, quarterTarget } from "@/lib/cdpms/activities";
import { percent } from "@/lib/cdpms/report";
import type { Activity } from "@/components/activities/types";

export function ActivitySummary({ activity: a }: { activity: Activity }) {
  const goal = goalOf(a.goalId);
  const target = quarterTarget(a.goalId, a.quarter);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Annual Target" value={String(goal?.annualTarget ?? "-")} description="FY 2025/2026" icon={Flag} tone="primary" />
      <StatCard title="Quarter Target" value={String(target)} description={`Quarter ${a.quarter}`} icon={Target} tone="info" />
      <StatCard title="Achieved" value={String(a.quantity)} description="Reported this quarter" icon={CheckCircle} tone="success" />
      <StatCard title="Quarter Completion" value={`${percent(a.quantity, target)}%`} description="Achieved against target" icon={Percent} tone="gold" />
    </div>
  );
}
