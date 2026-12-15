// components/officer-profile/reports-history.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ReportsHistory() {
  const rows = [
    { name: "Quarterly Report Q1 2026", quarter: "Q1", date: "2026-03-31", status: "Completed" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Reports History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary text-secondary-foreground">
                <th className="px-3 py-2 text-left font-semibold">Report Name</th>
                <th className="px-3 py-2 text-left font-semibold">Quarter</th>
                <th className="px-3 py-2 text-left font-semibold">Date</th>
                <th className="px-3 py-2 text-left font-semibold">Status</th>
                <th className="px-3 py-2 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="px-3 py-2">{r.name}</td>
                  <td className="px-3 py-2">{r.quarter}</td>
                  <td className="px-3 py-2 text-muted-foreground">{r.date}</td>
                  <td className="px-3 py-2"><Badge variant="default">{r.status}</Badge></td>
                  <td className="px-3 py-2 text-right">
                    <Button size="sm" variant="outline">Preview</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
