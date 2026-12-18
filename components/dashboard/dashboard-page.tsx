"use client";

import { useMemo, useState } from "react";
import {
  ClipboardList,
  Target,
  TrendingUp,
  CheckCircle,
  FilePlus2,
  ClipboardCheck,
  UserRoundCheck,
} from "lucide-react";

import { StatCard } from "./stat-card";
import { ProgressCard } from "./progress-card";
import { PerformanceChart } from "./performance-chart";
import { ActivityCard } from "./activity-card";
import { DeadlineCard } from "./deadline-card";
import { QuickActionCard } from "./quick-action-card";
import { QuarterlyReportTable } from "./quarterly-report-table";
import { DataTablePagination } from "@/components/shared/data-table-pagination";

import { activityRows } from "@/lib/cdpms/activities";
import { dashboardFeed } from "@/lib/cdpms/dashboard";
import { fomuRows } from "@/lib/cdpms/fomu";
import { CURRENT_QUARTER } from "@/lib/cdpms/performance";
import { summarize } from "@/lib/cdpms/report";
import { reportPeriod } from "@/lib/cdpms/reports";
import { organization } from "@/lib/cdpms/settings";
import { upcomingDeadlines } from "@/lib/cdpms/supervisor";
import { currentUser } from "@/lib/cdpms/user";

const FISCAL_YEAR = "2025/2026";

export function DashboardPage() {
  // Everything here is derived from Planning and Activities, the same data as every other page.
  // TODO: replace with data from your API
  const rows = fomuRows(CURRENT_QUARTER);
  const s = summarize(rows);
  const { from, to } = reportPeriod(FISCAL_YEAR, `Q${CURRENT_QUARTER}`);
  const station = organization.find((o) => o.label === "Office Address")?.value;

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const paginatedRows = useMemo(
    () => rows.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [rows, currentPage, pageSize],
  );

  const feed = dashboardFeed(activityRows, currentUser.shortName);
  const deadlines = upcomingDeadlines()
    .slice(0, 3)
    .map((d) => ({ title: d.name, date: d.due, remaining: d.remaining, urgent: d.priority === "High" }));

  return (
    <div className="space-y-6">
      {/* Key figures */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Planned activities"
          value={String(s.count)}
          description={`Quarter ${CURRENT_QUARTER}, FY ${FISCAL_YEAR}`}
          icon={ClipboardList}
          tone="info"
        />
        <StatCard
          title="Quarter performance"
          value={`${s.quarterRate}%`}
          description="Average against quarter target"
          icon={Target}
          tone="gold"
        />
        <StatCard
          title="Annual performance"
          value={`${s.annualRate}%`}
          description="Cumulative against annual target"
          icon={TrendingUp}
          tone="primary"
        />
        <StatCard
          title="Targets met"
          value={`${s.met} / ${s.count}`}
          description="Activities at 100% this quarter"
          icon={CheckCircle}
          tone="success"
        />
      </div>

      {/* Trend + progress */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>

        <div className="flex flex-col gap-6">
          <ProgressCard
            title="Quarter target"
            value={s.quarterRate}
            description="Average completion across all activities"
          />
          <ProgressCard
            title="Annual target"
            value={s.annualRate}
            description="Year-to-date completion"
          />
        </div>
      </div>

      {/* Fomu Na. 3 */}
      <QuarterlyReportTable
        rows={paginatedRows}
        fiscalYear={FISCAL_YEAR}
        from={from}
        to={to}
        station={station}
        officer={{ name: currentUser.name, title: "Afisa Maendeleo ya Jamii" }}
      />

      {rows.length > 0 && (
        <DataTablePagination
          totalCount={rows.length}
          pageSize={pageSize}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          recordLabel="activities"
        />
      )}

      {/* Bottom */}
      <div className="grid gap-6 lg:grid-cols-3">
        <ActivityCard activities={feed} />

        <DeadlineCard items={deadlines} />

        <QuickActionCard
          actions={[
            { label: "Create quarterly report", icon: FilePlus2, href: "/reports" },
            { label: "Report an activity", icon: ClipboardCheck, href: "/activities" },
            { label: "My assigned goals", icon: UserRoundCheck, href: "/assignments" },
          ]}
        />
      </div>
    </div>
  );
}
