// components/officer-profile/recent-timeline.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function RecentTimeline() {
  const items = [
    { date: "2026-11-15", action: "Goal Assigned" },
    { date: "2026-11-18", action: "Activity Started" },
    { date: "2026-11-19", action: "Evidence Uploaded" },
    { date: "2026-11-20", action: "Submitted for Approval" },
    { date: "2026-11-23", action: "Approved" },
    { date: "2026-12-01", action: "Report Generated" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Timeline</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {items.map((i, idx) => (
          <div key={idx} className="flex justify-between">
            <span>{i.action}</span>
            <span className="text-muted-foreground">{i.date}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
