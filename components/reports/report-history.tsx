// components/reports/report-history.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReportStatusBadge } from "./report-status";
import type { ReportHistoryItem } from "./types";

export function ReportHistory({ items }: { items: ReportHistoryItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Report History</CardTitle>
      </CardHeader>

      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reports generated yet.</p>
        ) : (
          <ol className="relative space-y-4 border-l pl-5">
            {items.map((h) => (
              <li key={h.id} className="relative flex items-center justify-between gap-3">
                <span aria-hidden className="absolute -left-[26px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-primary ring-4 ring-card" />
                <div>
                  <p className="text-sm font-medium">{h.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {h.generatedBy} on {h.date}
                  </p>
                </div>
                <ReportStatusBadge status={h.status} />
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
