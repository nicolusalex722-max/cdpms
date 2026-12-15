// components/officer-profile/profile-actions.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ProfileActions() {
  const items = ["View Activities", "View Performance", "View Reports", "Send Notification", "Assign New Goal"];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {items.map((i) => (
          <Button key={i} className="w-full" variant="outline">{i}</Button>
        ))}
      </CardContent>
    </Card>
  );
}
