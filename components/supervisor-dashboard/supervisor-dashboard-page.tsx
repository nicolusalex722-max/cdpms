// components/supervisor-dashboard/supervisor-dashboard-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FileDown, RefreshCw } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Notice } from "@/components/shared/notice";
import { Button } from "@/components/ui/button";
import { ApprovalDialog } from "@/components/approvals/approval-dialog";
import { SupervisorSummary } from "./supervisor-summary";
import { PendingApprovals } from "./pending-approvals";
import { OfficerPerformance } from "./officer-performance";
import { PerformanceOverview } from "./performance-overview";
import { DepartmentProgress } from "./department-progress";
import { RecentActivities } from "./recent-activities";
import { UpcomingDeadlines } from "./upcoming-deadlines";
import { DashboardAlerts } from "./dashboard-alerts";
import { QuickActions } from "./quick-actions";
import { ActivityTrends } from "./activity-trends";
import { activityRows, canReview, transition } from "@/lib/cdpms/activities";
import { deriveApprovals } from "@/lib/cdpms/approvals";
import { downloadCsv } from "@/lib/cdpms/csv";
import {
  activityTrend,
  dashboardAlerts,
  officerPerformance,
  recentActivities,
  supervisorMetrics,
} from "@/lib/cdpms/supervisor";
import type { Activity, ReviewDecision } from "@/components/activities/types";

const clock = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

export function SupervisorDashboardPage() {
  const router = useRouter();

  // TODO: share this state with the Activities and Approvals pages (store or API)
  const [activities, setActivities] = useState<Activity[]>(activityRows);
  const [reviewing, setReviewing] = useState<Activity | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => setCurrentTime(clock());

    updateTime();

    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  const metrics = useMemo(() => supervisorMetrics(activities), [activities]);
  const pending = useMemo(() => deriveApprovals(activities).filter((r) => r.status === "Pending"), [activities]);
  const officers = useMemo(() => officerPerformance(activities), [activities]);
  const trend = useMemo(() => activityTrend(activities), [activities]);
  const recent = useMemo(() => recentActivities(activities), [activities]);
  const alerts = useMemo(() => dashboardAlerts(activities), [activities]);

  const find = (id: string) => activities.find((a) => a.id === id) ?? null;

  function handleDecide(a: Activity, decision: ReviewDecision, comment: string) {
    const actions = { Approved: "Approved", Returned: "Returned for changes", Rejected: "Rejected" } as const;
    // TODO: on approval, add a.quantity to the goal's quarter actuals
    setActivities((prev) => prev.map((x) => (x.id === a.id ? transition(x, decision, actions[decision], comment) : x)));
    setReviewing(null);
    setNotice(`"${a.goal}" was ${decision.toLowerCase()}.`);
  }

  function refresh() {
    router.refresh(); // TODO: refetch your data here
    setCurrentTime(clock());
  }

  function exportOfficers() {
    downloadCsv(
      "officer-performance.csv",
      ["Rank", "Officer", "Department", "Approved reports", "Score", "Approval rate (%)", "Rating"],
      officers.map((o) => [o.rank, o.officer, o.department, o.completed, o.score, o.rate ?? "", o.status]),
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Supervisor Dashboard"
        description="Monitor officer performance, approvals, reports and overall district progress."
        actions={
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-muted-foreground md:inline">Updated {currentTime}</span>
            <Button variant="outline" size="sm" onClick={refresh}>
              <RefreshCw className="mr-2 h-4 w-4" /> Refresh
            </Button>
            <Button size="sm" onClick={exportOfficers} disabled={officers.length === 0}>
              <FileDown className="mr-2 h-4 w-4" /> Export CSV
            </Button>
          </div>
        }
      />

      {notice && <Notice onDismiss={() => setNotice(null)}>{notice}</Notice>}

      <SupervisorSummary metrics={metrics} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PendingApprovals
            rows={pending}
            canReview={(id) => {
              const a = find(id);
              return !!a && canReview(a);
            }}
            onReview={(id) => setReviewing(find(id))}
          />
        </div>
        <DashboardAlerts alerts={alerts} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PerformanceOverview />
        <ActivityTrends data={trend} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <OfficerPerformance rows={officers} />
        <DepartmentProgress />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <RecentActivities items={recent} />
        <UpcomingDeadlines />
        <QuickActions pending={metrics.pending} />
      </div>

      <ApprovalDialog
        activity={reviewing}
        onOpenChange={(open) => !open && setReviewing(null)}
        onDecide={handleDecide}
      />
    </div>
  );
}
