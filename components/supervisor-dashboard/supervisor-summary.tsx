// components/supervisor-dashboard/supervisor-summary.tsx

import { Users, ClipboardList, Clock, TrendingUp, FileText, AlertTriangle } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import type { supervisorMetrics } from "@/lib/cdpms/supervisor";

export function SupervisorSummary({ metrics: m }: { metrics: ReturnType<typeof supervisorMetrics> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard title="Total Officers" value={String(m.officers)} description={`${m.activeOfficers} active`} icon={Users} tone="primary" />
      <StatCard title="Active Activities" value={String(m.inProgress)} description="Drafts, submitted and returned" icon={ClipboardList} tone="info" />
      <StatCard title="Pending Approvals" value={String(m.pending)} description="Awaiting your review" icon={Clock} tone="gold" />
      <StatCard title="Overall Performance" value={`${m.overall}%`} description="Average goal progress, FY 2025/2026" icon={TrendingUp} tone="success" />
      <StatCard title="Completed Reports" value={String(m.completedReports)} description="Generated and ready" icon={FileText} tone="primary" />
      <StatCard title="Overdue Goals" value={String(m.overdueGoals)} description="Behind their quarter target" icon={AlertTriangle} tone="danger" />
    </div>
  );
}
