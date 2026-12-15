// components/supervisor-dashboard/department-progress.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Meter } from "@/components/dashboard/meter";
import { programProgress } from "@/lib/cdpms/supervisor";
import { TONE_TEXT, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";

export function DepartmentProgress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Department Progress</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {programProgress.map((d) => (
          <div key={d.name} className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium">{d.name}</span>
              <span className={cn("font-semibold tabular-nums", TONE_TEXT[toneOf(d.progress)])}>{d.progress}%</span>
            </div>
            <Meter value={d.progress} />
            <p className="text-xs text-muted-foreground">
              {d.completed} completed, {d.pending} pending
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
