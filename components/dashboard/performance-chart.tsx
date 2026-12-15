import { quarterlyTrend } from "@/lib/cdpms/report";

interface PerformanceChartProps {
  data?: typeof quarterlyTrend;
}

/** Cumulative planned vs actual performance by quarter (no chart library needed). */
export function PerformanceChart({ data = quarterlyTrend }: PerformanceChartProps) {
  return (
    <div className="flex h-80 flex-col rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold">Performance Overview</h3>
          <p className="text-xs text-muted-foreground">
            Cumulative plan vs actual, FY 2025/2026
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rounded-sm bg-gold" /> Planned
          </span>
          <span className="flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rounded-sm bg-primary" /> Actual
          </span>
        </div>
      </div>

      <div className="mt-4 grid flex-1 grid-cols-4 gap-6 border-b">
        {data.map((q) => (
          <div
            key={q.label}
            className="flex h-full items-end justify-center gap-2"
            role="img"
            aria-label={`${q.label}: planned ${q.planned}%, actual ${q.actual ?? "not yet reported"}${q.actual !== null ? "%" : ""}`}
          >
            <Bar value={q.planned} className="bg-gold" />
            {q.actual !== null ? (
              <Bar value={q.actual} className="bg-primary" />
            ) : (
              <div className="w-8 rounded-t-md border border-dashed border-border" style={{ height: "8%" }} />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-6 pt-2 text-center text-xs font-medium text-muted-foreground">
        {data.map((q) => (
          <span key={q.label}>{q.label}</span>
        ))}
      </div>
    </div>
  );
}

function Bar({ value, className }: { value: number; className: string }) {
  return (
    <div className="flex h-full flex-col justify-end">
      <span className="mb-1 text-center text-[11px] font-semibold tabular-nums">{value}%</span>
      <div
        className={`w-8 rounded-t-md ${className}`}
        style={{ height: `${value * 0.78}%` }}
      />
    </div>
  );
}
