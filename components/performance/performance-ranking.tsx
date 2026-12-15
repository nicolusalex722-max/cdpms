// components/performance/performance-ranking.tsx

import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Meter } from "@/components/dashboard/meter";
import { rankingRows } from "@/lib/cdpms/performance";
import { cn } from "@/lib/utils";
import type { PerfStatus } from "./types";

const RATING_STYLE: Record<PerfStatus, string> = {
  Outstanding: "border-warning/50 bg-gold/30 text-warning-ink",
  Excellent: "border-success/30 bg-success/10 text-success",
  Good: "border-info/30 bg-info/10 text-info",
  "Needs Improvement": "border-destructive/30 bg-destructive/10 text-destructive",
};

export function PerformanceRanking() {
  return (
    <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="border-b px-5 py-4">
        <h3 className="font-semibold">Officer Ranking</h3>
        <p className="text-xs text-muted-foreground">Composite score for FY 2025/2026</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-160 text-sm">
          <caption className="sr-only">Officers ranked by performance score</caption>

          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {["Rank", "Officer", "Department", "Score", "Rating"].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-left font-semibold">{h}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rankingRows.map((r) => (
              <tr
                key={r.rank}
                className={cn(
                  "border-b last:border-0",
                  r.isYou ? "bg-accent/60 font-medium" : "even:bg-muted/40",
                )}
              >
                <td className="px-4 py-3 tabular-nums">
                  {r.rank === 1 ? (
                    <>
                      <Trophy aria-hidden className="inline h-4 w-4 text-warning-ink" />
                      <span className="sr-only">1</span>
                    </>
                  ) : (
                    r.rank
                  )}
                </td>
                <td className="px-4 py-3">
                  {r.officer}
                  {r.isYou && <span className="ml-2 rounded bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">YOU</span>}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{r.department}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 tabular-nums">{r.score}</span>
                    <Meter value={r.score} className="w-20" />
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Badge variant="outline" className={cn("font-semibold", RATING_STYLE[r.status])}>
                    {r.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
