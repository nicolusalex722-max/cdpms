// components/supervisor-dashboard/performance-overview.tsx

import { PerformanceChart } from "@/components/performance/performance-chart";

/** The same planned-versus-actual trend as the Performance page, so the two can never differ. */
export function PerformanceOverview() {
  return <PerformanceChart />;
}
