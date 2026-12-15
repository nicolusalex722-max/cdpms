// components/supervisor-dashboard/recent-activities.tsx

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityStatus } from "@/components/activities/activity-status";
import type { Activity } from "@/components/activities/types";

export function RecentActivities({ items }: { items: Activity[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Activities</CardTitle>
      </CardHeader>

      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">No activity has been submitted yet.</p>
        ) : (
          <ul className="space-y-3">
            {items.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
                <div className="min-w-0 space-y-1">
                  <p className="truncate text-sm font-medium" title={a.goal}>{a.goal}</p>
                  <p className="text-xs text-muted-foreground">{a.author}, {a.updatedAt}</p>
                  <ActivityStatus status={a.status} />
                </div>
                <Button size="sm" variant="outline" asChild>
                  <Link href={`/activities/${a.id}`}>Quick View</Link>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
