// components/notifications/types.ts

export type NotificationType =
  | "Goal Assigned"
  | "Goal Updated"
  | "Quarter Deadline"
  | "Performance Reviewed"
  | "Report Generated"
  | "Approval Request"
  | "System Announcement"
  | "Account Activity";

export type NotificationPriority = "High" | "Medium" | "Low";
export type NotificationStatus = "Unread" | "Read" | "Archived";

export const NOTIFICATION_TYPES: NotificationType[] = [
  "Goal Assigned",
  "Goal Updated",
  "Quarter Deadline",
  "Performance Reviewed",
  "Report Generated",
  "Approval Request",
  "System Announcement",
  "Account Activity",
];

export const NOTIFICATION_PRIORITIES: NotificationPriority[] = ["High", "Medium", "Low"];

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
  status: NotificationStatus;
  /** Relative time for the list, e.g. "2h ago" */
  time: string;
  /** Full date for the details view */
  date: string;
  sender?: string;
  relatedModule?: "Planning" | "Reports" | "Performance" | "Users";
}

export interface NotificationFilters {
  query: string;
  /** "inbox" = Unread + Read (everything except Archived) */
  status: "inbox" | NotificationStatus;
  type: NotificationType | "all";
  priority: NotificationPriority | "all";
}

export const DEFAULT_NOTIFICATION_FILTERS: NotificationFilters = {
  query: "",
  status: "inbox",
  type: "all",
  priority: "all",
};
