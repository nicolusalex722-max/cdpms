// components/notifications/notification-actions.tsx

import { Button } from "@/components/ui/button";
import { CheckCheck } from "lucide-react";

interface NotificationActionsProps {
  unreadCount: number;
  onMarkAllRead: () => void;
}

export function NotificationActions({ unreadCount, onMarkAllRead }: NotificationActionsProps) {
  return (
    <Button variant="outline" size="sm" disabled={unreadCount === 0} onClick={onMarkAllRead}>
      <CheckCheck className="mr-2 h-4 w-4" />
      Mark All as Read
      {unreadCount > 0 && (
        <span className="ml-2 rounded-full bg-primary px-1.5 text-xs font-semibold tabular-nums text-primary-foreground">
          {unreadCount}
        </span>
      )}
    </Button>
  );
}
