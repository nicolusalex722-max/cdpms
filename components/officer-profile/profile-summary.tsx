// components/officer-profile/profile-summary.tsx

import { Target, ClipboardList, TrendingUp, FileText, CheckCircle, Calendar } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";

export function ProfileSummary() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard title="Assigned Goals" value="12" description="Goals" icon={Target} tone="primary" />
      <StatCard title="Completed Activities" value="46" description="Activities" icon={ClipboardList} tone="success" />
      <StatCard title="Performance Score" value="92%" description="Score" icon={TrendingUp} tone="gold" />
      <StatCard title="Reports Submitted" value="18" description="Reports" icon={FileText} tone="info" />
      <StatCard title="Approval Rate" value="96%" description="Rate" icon={CheckCircle} tone="success" />
      <StatCard title="Years of Service" value="7" description="Years" icon={Calendar} tone="primary" />
    </div>
  );
}
