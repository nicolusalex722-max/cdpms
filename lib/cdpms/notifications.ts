// lib/cdpms/notifications.ts

import {
  DEFAULT_NOTIFICATION_FILTERS,
  type NotificationFilters,
  type NotificationItem,
} from "@/components/notifications/types";

export const MODULE_ROUTE: Record<NonNullable<NotificationItem["relatedModule"]>, string> = {
  Planning: "/goals",
  Reports: "/reports",
  Performance: "/performance",
  Users: "/users",
};

export function summarizeNotifications(items: NotificationItem[]) {
  const live = items.filter((n) => n.status !== "Archived");
  return {
    unread: items.filter((n) => n.status === "Unread").length,
    read: items.filter((n) => n.status === "Read").length,
    deadlines: live.filter((n) => n.type === "Quarter Deadline").length,
    approvals: live.filter((n) => n.type === "Approval Request").length,
  };
}

export const isNotificationFiltered = (f: NotificationFilters) =>
  (Object.keys(DEFAULT_NOTIFICATION_FILTERS) as (keyof NotificationFilters)[]).some(
    (k) => f[k] !== DEFAULT_NOTIFICATION_FILTERS[k],
  );

export function filterNotifications(items: NotificationItem[], f: NotificationFilters) {
  const q = f.query.trim().toLowerCase();
  return items.filter(
    (n) =>
      (!q || n.title.toLowerCase().includes(q) || n.message.toLowerCase().includes(q)) &&
      (f.status === "inbox" ? n.status !== "Archived" : n.status === f.status) &&
      (f.type === "all" || n.type === f.type) &&
      (f.priority === "all" || n.priority === f.priority),
  );
}

const n = (
  id: string, title: string, message: string, type: NotificationItem["type"],
  priority: NotificationItem["priority"], status: NotificationItem["status"],
  time: string, date: string, relatedModule?: NotificationItem["relatedModule"], sender?: string,
): NotificationItem => ({ id, title, message, type, priority, status, time, date, relatedModule, sender });

/** Sample data — replace with API / database results. */
export const notificationItems: NotificationItem[] = [
  n("n1", "Annual Goal Approved", "Your Annual Goal has been approved by the District Executive Director.", "Approval Request", "High", "Unread", "2h ago", "08 Dec 2025", "Planning", "DED"),
  n("n2", "Quarter Two Deadline", "Quarter Two reporting closes in three days. Submit Fomu Na. 3 before 31 December.", "Quarter Deadline", "High", "Unread", "5h ago", "08 Dec 2025", "Reports"),
  n("n3", "New Goal Assigned", "You have been assigned \"Kusimamia miradi ya maendeleo ya vijiji\" for Quarter Two.", "Goal Assigned", "Medium", "Unread", "Yesterday", "07 Dec 2025", "Planning", "Amina Juma"),
  n("n4", "Performance Review Completed", "Your quarterly performance evaluation has been completed.", "Performance Reviewed", "Medium", "Read", "1d ago", "07 Dec 2025", "Performance", "Amina Juma"),
  n("n5", "New Report Available", "Annual Performance Report is ready for download.", "Report Generated", "Low", "Read", "2d ago", "06 Dec 2025", "Reports"),
  n("n6", "Goal Target Updated", "The annual target for \"Kusajili vikundi vya uzalishaji mali\" was changed to 40.", "Goal Updated", "Low", "Read", "2d ago", "06 Dec 2025", "Planning", "Joseph Mwakyusa"),
  n("n7", "Department Announcement", "Community Development Department meeting scheduled for Friday.", "System Announcement", "Low", "Read", "3d ago", "05 Dec 2025", "Users"),
  n("n8", "Password Changed", "Your password was changed successfully. If this was not you, contact an administrator.", "Account Activity", "Medium", "Archived", "1w ago", "01 Dec 2025"),
];
