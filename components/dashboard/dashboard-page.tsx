import {
  ClipboardList,
  Target,
  TrendingUp,
  CheckCircle,
  FilePlus2,
  FileSpreadsheet,
} from "lucide-react";

import { StatCard } from "./stat-card";
import { ProgressCard } from "./progress-card";
import { PerformanceChart } from "./performance-chart";
import { ActivityCard } from "./activity-card";
import { DeadlineCard } from "./deadline-card";
import { QuickActionCard } from "./quick-action-card";
import { QuarterlyReportTable } from "./quarterly-report-table";

import { sampleRows, summarize } from "@/lib/cdpms/report";

export function DashboardPage() {
  const rows = sampleRows; // TODO: replace with data from your API
  const s = summarize(rows);

  return (
    <div className="space-y-6">
      {/* Key figures */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Planned activities"
          value={String(s.count)}
          description="FY 2025/2026"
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
        rows={rows}
        from="01/10/2025"
        to="31/12/2025"
        station="Halmashauri ya Jiji la Mbeya"
        officer={{ name: "", title: "Afisa Maendeleo ya Jamii" }}
      />

      {/* Bottom */}
      <div className="grid gap-6 lg:grid-cols-3">
        <ActivityCard
          activities={[
            { title: "Quarter 2 report drafted", time: "2h ago" },
            { title: "Group registrations updated", time: "Yesterday" },
          ]}
        />

        <DeadlineCard
          items={[
            { title: "Submit Fomu Na. 3", date: "Dec 15", urgent: true },
            { title: "Annual plan review", date: "Jan 10" },
          ]}
        />

        <QuickActionCard
          actions={[
            { label: "Create quarterly report", icon: FilePlus2 },
            { label: "Export to Excel", icon: FileSpreadsheet },
          ]}
        />
      </div>
    </div>
  );
}
