// components/notifications/notification-meta.ts

import {
  Bell,
  CheckCircle,
  Clock,
  FileText,
  Target,
  TrendingUp,
  User,
  type LucideIcon,
} from "lucide-react";
import type { NotificationPriority, NotificationType } from "./types";

export const TYPE_ICON: Record<NotificationType, LucideIcon> = {
  "Goal Assigned": Target,
  "Goal Updated": Target,
  "Quarter Deadline": Clock,
  "Performance Reviewed": TrendingUp,
  "Report Generated": FileText,
  "Approval Request": CheckCircle,
  "System Announcement": Bell,
  "Account Activity": User,
};

/** Badge colours: red = act now, gold = soon, grey = informational. */
export const PRIORITY_STYLE: Record<NotificationPriority, string> = {
  High: "border-destructive/30 bg-destructive/10 text-destructive",
  Medium: "border-warning/50 bg-gold/25 text-warning-ink",
  Low: "border-border bg-muted text-muted-foreground",
};

/** Icon chip colours by priority. */
export const PRIORITY_ICON: Record<NotificationPriority, string> = {
  High: "bg-destructive/10 text-destructive",
  Medium: "bg-gold/30 text-warning-ink",
  Low: "bg-primary/10 text-primary",
};
