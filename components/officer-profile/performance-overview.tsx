// components/officer-profile/performance-overview.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function PerformanceOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Performance Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm">Overall Performance</p>
          <Progress value={92} className="h-2" />
          <p className="text-xs text-muted-foreground">92%</p>
        </div>
        <div>
          <p className="text-sm">Annual Goal Completion</p>
          <Progress value={85} className="h-2" />
          <p className="text-xs text-muted-foreground">85%</p>
        </div>
        <div>
          <p className="text-sm">Quarterly Progress</p>
          <Progress value={78} className="h-2" />
          <p className="text-xs text-muted-foreground">78%</p>
        </div>
        <div>
          <p className="text-sm">Approval Rate</p>
          <Progress value={96} className="h-2" />
          <p className="text-xs text-muted-foreground">96%</p>
        </div>
        <div>
          <p className="text-sm">Activity Completion Rate</p>
          <Progress value={90} className="h-2" />
          <p className="text-xs text-muted-foreground">90%</p>
        </div>
      </CardContent>
    </Card>
  );
}
