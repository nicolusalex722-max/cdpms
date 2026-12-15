// components/activity-details/activity-overview.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { goalOf } from "@/lib/cdpms/activities";
import { reportPeriod } from "@/lib/cdpms/reports";
import type { Activity } from "@/components/activities/types";

export function ActivityOverview({ activity: a }: { activity: Activity }) {
  const goal = goalOf(a.goalId);
  const { from, to } = reportPeriod(goal?.fiscalYear ?? "2025/2026", `Q${a.quarter}`);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Goal Information</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5 text-sm">
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <Item label="Annual Goal">{a.goal}</Item>
          <Item label="Expected Outcome">{goal ? `${goal.annualTarget} by the end of the year` : "-"}</Item>
          <Item label="Quarter">Quarter {a.quarter}</Item>
          <Item label="Reporting Period">FY {goal?.fiscalYear ?? "2025/2026"}, {from} to {to}</Item>
        </dl>

        <div className="space-y-4 border-t pt-5">
          <Section title="Description">{a.description}</Section>
          <Section title="Achievements">{a.achievements}</Section>
          <Section title="Challenges">{a.challenges}</Section>
          <Section title="Remarks">{a.remarks}</Section>
        </div>
      </CardContent>
    </Card>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{children}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: string }) {
  return (
    <section>
      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</h4>
      <p className="mt-1 whitespace-pre-line">{children.trim() || "-"}</p>
    </section>
  );
}
