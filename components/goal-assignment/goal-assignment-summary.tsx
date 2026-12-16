// components/goal-assignment/goal-assignment-summary.tsx

import { AlertTriangle, CheckCircle, ClipboardList, TrendingUp } from "lucide-react";

import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeAssignments } from "./data";
import type { GoalAssignment } from "./types";

export function GoalAssignmentSummary({ assignments }: { assignments: GoalAssignment[] }) {
  const s = summarizeAssignments(assignments);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total Assignments" value={String(s.total)} description="Goals assigned to officers" icon={ClipboardList} tone="info" />
      <StatCard title="In Progress" value={String(s.inProgress)} description="Being worked on" icon={TrendingUp} tone="primary" />
      <StatCard title="Completed" value={String(s.completed)} description="100% achieved" icon={CheckCircle} tone="success" />
      <StatCard title="Overdue" value={String(s.overdue)} description="Needs attention" icon={AlertTriangle} tone="gold" />
    </div>
  );
}
