// components/notifications/notifications-page.tsx
"use client";

import { useMemo, useState } from "react";

import { PageHeader } from "@/components/shared/page-header";
import { Notice } from "@/components/shared/notice";
import { NotificationsSummary } from "./notifications-summary";
import { NotificationFilter } from "./notification-filter";
import { NotificationList } from "./notification-list";
import { NotificationDetails } from "./notification-details";
import { NotificationActions } from "./notification-actions";
import { EmptyNotifications } from "./empty-notifications";
import {
  filterNotifications,
  isNotificationFiltered,
  notificationItems,
} from "@/lib/cdpms/notifications";
import {
  DEFAULT_NOTIFICATION_FILTERS,
  type NotificationFilters,
  type NotificationItem,
  type NotificationStatus,
} from "./types";

export function NotificationsPage() {
  // TODO: replace local state with your API / server actions
  const [items, setItems] = useState<NotificationItem[]>(notificationItems);
  const [filters, setFilters] = useState<NotificationFilters>(DEFAULT_NOTIFICATION_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const visible = useMemo(() => filterNotifications(items, filters), [items, filters]);
  const unreadCount = items.filter((n) => n.status === "Unread").length;
  const dirty = isNotificationFiltered(filters);

  // Read from the list so the dialog always shows the latest state
  const selected = items.find((n) => n.id === selectedId) ?? null;

  const setStatus = (id: string, status: NotificationStatus) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, status } : n)));

  function open(item: NotificationItem) {
    if (item.status === "Unread") setStatus(item.id, "Read");
    setSelectedId(item.id);
  }

  function toggleRead(item: NotificationItem) {
    setStatus(item.id, item.status === "Unread" ? "Read" : "Unread");
  }

  function toggleArchive(item: NotificationItem) {
    const archiving = item.status !== "Archived";
    setStatus(item.id, archiving ? "Archived" : "Read");
    setNotice(archiving ? `"${item.title}" was archived.` : `"${item.title}" was restored to your inbox.`);
  }

  function remove(item: NotificationItem) {
    setItems((prev) => prev.filter((n) => n.id !== item.id));
    setNotice(`"${item.title}" was deleted.`);
  }

  function markAllRead() {
    setItems((prev) => prev.map((n) => (n.status === "Unread" ? { ...n, status: "Read" } : n)));
    setNotice(`${unreadCount} ${unreadCount === 1 ? "notification" : "notifications"} marked as read.`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Stay updated with approvals, reminders and system activities."
        actions={<NotificationActions unreadCount={unreadCount} onMarkAllRead={markAllRead} />}
      />

      {notice && <Notice onDismiss={() => setNotice(null)}>{notice}</Notice>}

      <NotificationsSummary items={items} />

      <NotificationFilter
        value={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_NOTIFICATION_FILTERS)}
        dirty={dirty}
      />

      {visible.length === 0 ? (
        <EmptyNotifications filtered={dirty} onReset={() => setFilters(DEFAULT_NOTIFICATION_FILTERS)} />
      ) : (
        <NotificationList
          items={visible}
          onOpen={open}
          onToggleRead={toggleRead}
          onToggleArchive={toggleArchive}
          onDelete={remove}
        />
      )}

      <NotificationDetails
        item={selected}
        onOpenChange={(o) => !o && setSelectedId(null)}
        onMarkUnread={(item) => {
          setStatus(item.id, "Unread");
          setSelectedId(null);
        }}
      />
    </div>
  );
}
