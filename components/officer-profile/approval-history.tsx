// components/officer-profile/approval-history.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ApprovalHistory() {
  const rows = [
    { activity: "Community group registration", supervisor: "Amina Juma", decision: "Approved", date: "2026-11-23", remarks: "Good work" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Approval History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary text-secondary-foreground">
                <th className="px-3 py-2 text-left font-semibold">Activity</th>
                <th className="px-3 py-2 text-left font-semibold">Supervisor</th>
                <th className="px-3 py-2 text-left font-semibold">Decision</th>
                <th className="px-3 py-2 text-left font-semibold">Date</th>
                <th className="px-3 py-2 text-left font-semibold">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="px-3 py-2">{r.activity}</td>
                  <td className="px-3 py-2">{r.supervisor}</td>
                  <td className="px-3 py-2"><Badge variant="default">{r.decision}</Badge></td>
                  <td className="px-3 py-2 text-muted-foreground">{r.date}</td>
                  <td className="px-3 py-2">{r.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
