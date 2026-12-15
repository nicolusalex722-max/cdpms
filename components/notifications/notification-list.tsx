// components/notifications/notification-list.tsx

import { NotificationItem } from "./notification-item";
import type { NotificationItem as NItem } from "./types";

interface NotificationListProps {
  items: NItem[];
  onOpen?: (item: NItem) => void;
  onToggleRead?: (item: NItem) => void;
  onToggleArchive?: (item: NItem) => void;
  onDelete?: (item: NItem) => void;
}

export function NotificationList({ items, ...handlers }: NotificationListProps) {
  const fresh = items.filter((n) => n.status === "Unread");
  const earlier = items.filter((n) => n.status !== "Unread");

  // Only label the groups when both exist
  const groups = [
    { label: "New", items: fresh },
    { label: "Earlier", items: earlier },
  ].filter((g) => g.items.length > 0);
  const showLabels = groups.length > 1;

  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <section key={g.label} aria-label={g.label} className="space-y-3">
          {showLabels && (
            <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {g.label} ({g.items.length})
            </h3>
          )}
          <ul className="space-y-3">
            {g.items.map((n) => (
              <NotificationItem key={n.id} item={n} {...handlers} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
