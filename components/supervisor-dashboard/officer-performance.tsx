// components/supervisor-dashboard/officer-performance.tsx

import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Meter } from "@/components/dashboard/meter";
import type { OfficerPerfRow } from "@/lib/cdpms/supervisor";
import { cn } from "@/lib/utils";
import type { PerfStatus } from "@/components/performance/types";

const RATING_STYLE: Record<PerfStatus, string> = {
  Outstanding: "border-warning/50 bg-gold/30 text-warning-ink",
  Excellent: "border-success/30 bg-success/10 text-success",
  Good: "border-info/30 bg-info/10 text-info",
  "Needs Improvement": "border-destructive/30 bg-destructive/10 text-destructive",
};

const COLUMNS = ["Rank", "Officer", "Approved", "Score", "Approval Rate", "Rating"];

export function OfficerPerformance({ rows }: { rows: OfficerPerfRow[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Officer Performance</CardTitle>
      </CardHeader>

      <CardContent>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">No officers have a performance score yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-130 text-sm">
              <caption className="sr-only">Officers ranked by performance score</caption>
              <thead>
                <tr className="bg-secondary text-secondary-foreground">
                  {COLUMNS.map((c) => (
                    <th key={c} scope="col" className="px-3 py-2 text-left font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b last:border-0">
                    <td className="px-3 py-2.5 tabular-nums">
                      {r.rank === 1 ? (
                        <>
                          <Trophy aria-hidden className="inline h-4 w-4 text-warning-ink" />
                          <span className="sr-only">1</span>
                        </>
                      ) : (
                        r.rank
                      )}
                    </td>
                    <td className="px-3 py-2.5 font-medium">{r.officer}</td>
                    <td className="px-3 py-2.5 tabular-nums">{r.completed}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-7 tabular-nums">{r.score}</span>
                        <Meter value={r.score} className="w-16" />
                      </div>
                    </td>
                    <td className="px-3 py-2.5 tabular-nums">{r.rate === null ? "-" : `${r.rate}%`}</td>
                    <td className="px-3 py-2.5">
                      <Badge variant="outline" className={cn("font-semibold", RATING_STYLE[r.status])}>
                        {r.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
