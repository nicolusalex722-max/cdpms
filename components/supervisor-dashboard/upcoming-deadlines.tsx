// components/supervisor-dashboard/upcoming-deadlines.tsx

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { upcomingDeadlines, type Deadline } from "@/lib/cdpms/supervisor";
import { cn } from "@/lib/utils";

const PRIORITY_STYLE: Record<Deadline["priority"], string> = {
  High: "border-destructive/30 bg-destructive/10 text-destructive",
  Medium: "border-warning/50 bg-gold/25 text-warning-ink",
  Low: "border-border bg-muted text-muted-foreground",
};

export function UpcomingDeadlines() {
  const items = upcomingDeadlines();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Upcoming Deadlines</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {items.map((d) => (
          <div key={d.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{d.name}</p>
              <p className="text-xs text-muted-foreground">
                Due {d.due}, <span className={cn(d.days < 0 && "font-semibold text-destructive")}>{d.remaining}</span>
              </p>
            </div>
            <Badge variant="outline" className={cn("font-semibold", PRIORITY_STYLE[d.priority])}>
              {d.priority}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
