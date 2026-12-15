// components/notifications/notifications-summary.tsx

import { Bell, MailOpen, Clock, CheckCircle } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeNotifications } from "@/lib/cdpms/notifications";
import type { NotificationItem } from "./types";

export function NotificationsSummary({ items }: { items: NotificationItem[] }) {
  const s = summarizeNotifications(items);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Unread" value={String(s.unread)} description="Need your attention" icon={Bell} tone="primary" />
      <StatCard title="Read" value={String(s.read)} description="Already viewed" icon={MailOpen} tone="info" />
      <StatCard title="Reminders" value={String(s.deadlines)} description="Quarter deadlines" icon={Clock} tone="gold" />
      <StatCard title="Approvals" value={String(s.approvals)} description="Approval requests" icon={CheckCircle} tone="success" />
    </div>
  );
}
