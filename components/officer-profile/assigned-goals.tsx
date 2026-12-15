// components/officer-profile/assigned-goals.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function AssignedGoals() {
  const rows = [
    { goal: "Increase community group registrations", quarter: "Q3", target: 120, progress: 80, status: "In Progress" },
    { goal: "Conduct quarterly community meetings", quarter: "Q4", target: 4, progress: 100, status: "Completed" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Assigned Goals</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary text-secondary-foreground">
                <th className="px-3 py-2 text-left font-semibold">Goal</th>
                <th className="px-3 py-2 text-left font-semibold">Quarter</th>
                <th className="px-3 py-2 text-left font-semibold">Target</th>
                <th className="px-3 py-2 text-left font-semibold">Progress</th>
                <th className="px-3 py-2 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="px-3 py-2">{r.goal}</td>
                  <td className="px-3 py-2">{r.quarter}</td>
                  <td className="px-3 py-2">{r.target}</td>
                  <td className="px-3 py-2">
                    <Progress value={r.progress} className="h-2 w-20" />
                  </td>
                  <td className="px-3 py-2"><Badge variant="secondary">{r.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
