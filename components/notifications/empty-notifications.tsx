// components/notifications/empty-notifications.tsx

import { Bell, SearchX } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

interface EmptyNotificationsProps {
  /** True when notifications exist but the current filters hide them all. */
  filtered?: boolean;
  onReset?: () => void;
}

export function EmptyNotifications({ filtered, onReset }: EmptyNotificationsProps) {
  const Icon = filtered ? SearchX : Bell;

  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>{filtered ? "No notifications match your filters" : "You're all caught up!"}</EmptyTitle>
        <EmptyDescription>
          {filtered
            ? "Try a different search, status, type or priority."
            : "New approvals, reminders and announcements will appear here."}
        </EmptyDescription>
      </EmptyHeader>

      {filtered && (
        <Button variant="outline" onClick={onReset}>Clear filters</Button>
      )}
    </Empty>
  );
}
