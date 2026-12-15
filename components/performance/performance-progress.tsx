// components/performance/performance-progress.tsx

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Meter } from "@/components/dashboard/meter";
import { quarterProgress } from "@/lib/cdpms/performance";
import { TONE_TEXT, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";
import type { QuarterProgress } from "./types";

const STATUS_STYLE: Record<QuarterProgress["status"], string> = {
  "Target met": "bg-success/10 text-success",
  "On track": "bg-info/10 text-info",
  Behind: "bg-destructive/10 text-destructive",
  Upcoming: "bg-muted text-muted-foreground",
};

export function PerformanceProgress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quarterly Progress</CardTitle>
        <CardDescription>Average attainment of quarter targets</CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {quarterProgress.map((q) => (
          <div key={q.number} className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">{q.quarter}</p>
              <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", STATUS_STYLE[q.status])}>
                {q.status}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Meter value={q.progress} />
              <span
                className={cn(
                  "w-14 text-right text-sm font-semibold tabular-nums",
                  q.status === "Upcoming" ? "text-muted-foreground" : TONE_TEXT[toneOf(q.progress)],
                )}
              >
                {q.progress}%
              </span>
            </div>

            <p className="text-xs text-muted-foreground">
              {q.status === "Upcoming"
                ? `${q.completed + q.remaining} goals scheduled`
                : `${q.completed} of ${q.completed + q.remaining} goals met target`}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
