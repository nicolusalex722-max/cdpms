// components/performance/performance-chart.tsx
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { trendData } from "@/lib/cdpms/performance";

const TICK = { fill: "var(--muted-foreground)", fontSize: 12 };

export function PerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Trend</CardTitle>
        <CardDescription>Cumulative actual against plan, FY 2025/2026 (July to June)</CardDescription>
      </CardHeader>

      <CardContent>
        <div
          className="h-72 w-full"
          role="img"
          aria-label="Line chart of cumulative actual performance compared with the planned target for each month of the financial year"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={TICK} tickLine={false} axisLine={{ stroke: "var(--border)" }} />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                tickFormatter={(v) => `${v}%`}
                tick={TICK}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(v) => `${v}%`}
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "var(--foreground)",
                }}
              />
              <Legend iconType="plainline" wrapperStyle={{ fontSize: 12 }} />
              <Line
                name="Planned"
                type="monotone"
                dataKey="target"
                stroke="var(--warning)"
                strokeWidth={2}
                strokeDasharray="5 4"
                dot={false}
              />
              <Line
                name="Actual"
                type="monotone"
                dataKey="actual"
                stroke="var(--primary)"
                strokeWidth={3}
                dot={{ r: 3, fill: "var(--primary)" }}
                activeDot={{ r: 5 }}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
