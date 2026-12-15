// components/supervisor-dashboard/activity-trends.tsx
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TrendMonth } from "@/lib/cdpms/supervisor";

const TICK = { fill: "var(--muted-foreground)", fontSize: 12 };

export function ActivityTrends({ data }: { data: TrendMonth[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Activity Trends</CardTitle>
        <CardDescription>Reports submitted and approved each month this financial year</CardDescription>
      </CardHeader>

      <CardContent>
        <div
          className="h-64 w-full"
          role="img"
          aria-label="Bar chart of activity reports submitted and approved for each month of the financial year"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={TICK} tickLine={false} axisLine={{ stroke: "var(--border)" }} />
              <YAxis allowDecimals={false} tick={TICK} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: "var(--muted)", opacity: 0.5 }}
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "var(--foreground)",
                }}
              />
              <Legend iconType="square" wrapperStyle={{ fontSize: 12 }} />
              <Bar name="Submitted" dataKey="submitted" fill="var(--info)" radius={[4, 4, 0, 0]} />
              <Bar name="Approved" dataKey="approved" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
