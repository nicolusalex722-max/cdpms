// components/officer-profile/activity-history.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ActivityHistory() {
  const rows = [
    { activity: "Community group registration", goal: "Increase registrations", date: "2026-11-20", status: "Approved", evidence: 3, decision: "Approved" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Activity History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary text-secondary-foreground">
                <th className="px-3 py-2 text-left font-semibold">Activity</th>
                <th className="px-3 py-2 text-left font-semibold">Goal</th>
                <th className="px-3 py-2 text-left font-semibold">Date</th>
                <th className="px-3 py-2 text-left font-semibold">Status</th>
                <th className="px-3 py-2 text-left font-semibold">Evidence</th>
                <th className="px-3 py-2 text-left font-semibold">Decision</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="px-3 py-2">{r.activity}</td>
                  <td className="px-3 py-2">{r.goal}</td>
                  <td className="px-3 py-2 text-muted-foreground">{r.date}</td>
                  <td className="px-3 py-2"><Badge variant="secondary">{r.status}</Badge></td>
                  <td className="px-3 py-2">{r.evidence}</td>
                  <td className="px-3 py-2">{r.decision}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
