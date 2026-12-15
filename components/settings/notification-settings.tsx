// components/settings/notification-settings.tsx
"use client";

import { Switch } from "@/components/ui/switch";
import { useLocalPreference } from "@/lib/cdpms/preferences";
import { SettingRow, SettingsCard } from "./settings-card";
import {
  DEFAULT_NOTIFICATION_PREFS,
  type NotificationPrefs,
  type SectionProps,
} from "./types";

type Row = { key: keyof NotificationPrefs; label: string; description: string };

const GROUPS: { title: string; description?: string; rows: Row[] }[] = [
  {
    title: "Channels",
    rows: [
      { key: "email", label: "Email Notifications", description: "Receive notifications by email." },
      { key: "system", label: "System Notifications", description: "Show notifications inside CDPMS." },
    ],
  },
  {
    title: "Alerts",
    rows: [
      { key: "performance", label: "Performance Alerts", description: "When a goal falls behind its quarter target." },
      { key: "deadlines", label: "Goal Deadlines", description: "Reminders before quarter reporting closes." },
      { key: "reports", label: "Report Availability", description: "When a report is generated or approved." },
    ],
  },
  {
    title: "Summaries",
    description: "Digests are sent by email.",
    rows: [
      { key: "weekly", label: "Weekly Summary", description: "Your progress every Monday." },
      { key: "monthly", label: "Monthly Summary", description: "A month-end performance overview." },
    ],
  },
];

export function NotificationSettings({ notify }: SectionProps) {
  const [prefs, update] = useLocalPreference<NotificationPrefs>("notifications", DEFAULT_NOTIFICATION_PREFS);

  return (
    <SettingsCard title="Notifications" description="Choose what you hear about and where. Changes save automatically.">
      {GROUPS.map((g) => (
        <section key={g.title} className="space-y-4 border-t pt-5 first:border-t-0 first:pt-0">
          <div>
            <h3 className="text-sm font-semibold">{g.title}</h3>
            {g.description && <p className="text-xs text-muted-foreground">{g.description}</p>}
          </div>

          {g.rows.map((r) => {
            const isDigest = r.key === "weekly" || r.key === "monthly";
            const disabled = isDigest && !prefs.email;

            return (
              <SettingRow
                key={r.key}
                id={`notif-${r.key}`}
                label={r.label}
                description={disabled ? "Turn on Email Notifications to receive summaries." : r.description}
              >
                <Switch
                  id={`notif-${r.key}`}
                  checked={Boolean(prefs[r.key]) && !disabled}
                  disabled={disabled}
                  onCheckedChange={(v) => {
                    update({ [r.key]: v } as Partial<NotificationPrefs>);
                    notify(`${r.label} turned ${v ? "on" : "off"}.`);
                  }}
                />
              </SettingRow>
            );
          })}
        </section>
      ))}
    </SettingsCard>
  );
}
