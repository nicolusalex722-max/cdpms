// components/officer-profile/achievements-card.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Star, Award } from "lucide-react";

export function AchievementsCard() {
  const items = [
    { title: "Best Performer", desc: "Top officer this quarter" },
    { title: "100% Goal Completion", desc: "All goals completed" },
    { title: "Outstanding Officer", desc: "Excellent performance" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Achievements</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((i, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <Trophy className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium">{i.title}</p>
              <p className="text-xs text-muted-foreground">{i.desc}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
