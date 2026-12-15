// components/activities/activities-summary.tsx

import { ClipboardList, CheckCircle, Clock, FileEdit } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeActivities } from "@/lib/cdpms/activities";
import type { Activity } from "./types";

export function ActivitiesSummary({ activities }: { activities: Activity[] }) {
  const s = summarizeActivities(activities);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total Activities" value={String(s.total)} description="All quarterly reports" icon={ClipboardList} tone="primary" />
      <StatCard title="Awaiting Review" value={String(s.submitted)} description="Submitted to supervisor" icon={Clock} tone="gold" />
      <StatCard title="Approved" value={String(s.approved)} description="Counted in reports" icon={CheckCircle} tone="success" />
      <StatCard title="Needs Action" value={String(s.needsAction)} description="Drafts and returned" icon={FileEdit} tone="info" />
    </div>
  );
}
