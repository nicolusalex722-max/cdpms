// components/activities/activity-timeline.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TimelineEntry } from "./types";

export function ActivityTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Timeline</CardTitle>
      </CardHeader>

      <CardContent>
        <ol className="relative space-y-4 border-l pl-5 text-sm">
          {entries.map((e, i) => (
            <li key={i} className="relative flex justify-between gap-3">
              <span aria-hidden className="absolute -left-6.5 top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-card" />
              <span>
                {e.action}
                {e.by && <span className="text-muted-foreground"> by {e.by}</span>}
              </span>
              <span className="shrink-0 text-muted-foreground">{e.date}</span>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
