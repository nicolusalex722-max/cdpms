// components/planning/planning-stats.tsx

import { Target, CheckCircle, TrendingUp, AlertTriangle } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeGoals } from "@/lib/cdpms/goals";
import type { Goal } from "./types";

export function PlanningStats({ goals }: { goals: Goal[] }) {
  const s = summarizeGoals(goals);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Annual Goals" value={String(s.annual)} description="FY 2025/2026" icon={Target} tone="info" />
      <StatCard title="Completed Goals" value={String(s.completed)} description="100% achieved" icon={CheckCircle} tone="success" />
      <StatCard title="In Progress" value={String(s.inProgress)} description="On track this quarter" icon={TrendingUp} tone="primary" />
      <StatCard title="Overdue" value={String(s.overdue)} description="Needs attention" icon={AlertTriangle} tone="gold" />
    </div>
  );
}
