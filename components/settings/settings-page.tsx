// components/settings/settings-page.tsx
"use client";

import { useEffect, useState, type ComponentType } from "react";

import { PageHeader } from "@/components/shared/page-header";
import { Notice } from "@/components/shared/notice";
import { SECTIONS, SettingsSidebar } from "./settings-sidebar";
import { ProfileSettings } from "./profile-settings";
import { AccountSettings } from "./account-settings";
import { AppearanceSettings } from "./appearance-settings";
import { SecuritySettings } from "./security-settings";
import { NotificationSettings } from "./notification-settings";
import { OrganizationSettings } from "./organization-settings";
import { SystemSettings } from "./system-settings";
import { AboutSystem } from "./about-system";
import type { SectionProps, SettingsSectionId } from "./types";

const VIEWS: Record<SettingsSectionId, ComponentType<SectionProps>> = {
  profile: ProfileSettings,
  account: AccountSettings,
  appearance: AppearanceSettings,
  security: SecuritySettings,
  notifications: NotificationSettings,
  organization: OrganizationSettings,
  system: SystemSettings,
  about: AboutSystem,
};

interface NoticeState {
  tone: "success" | "warning";
  text: string;
}

export function SettingsPage() {
  const [active, setActive] = useState<SettingsSectionId>("profile");
  const [notice, setNotice] = useState<NoticeState | null>(null);

  // Open the section named in the URL, e.g. /settings#security
  useEffect(() => {
    const id = window.location.hash.slice(1) as SettingsSectionId;
    if (SECTIONS.some((s) => s.id === id)) setActive(id);
  }, []);

  function select(id: SettingsSectionId) {
    setActive(id);
    setNotice(null);
    window.history.replaceState(null, "", `#${id}`);
  }

  const View = VIEWS[active];
  const title = SECTIONS.find((s) => s.id === active)?.label;

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account, preferences and system configuration." />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <SettingsSidebar active={active} onSelect={select} />

        <div className="min-w-0 space-y-4" aria-label={title}>
          {notice && (
            <Notice tone={notice.tone} onDismiss={() => setNotice(null)}>
              {notice.text}
            </Notice>
          )}

          {/* key resets a section's form state when you switch away and back */}
          <View key={active} notify={(text, tone = "success") => setNotice({ tone, text })} />
        </div>
      </div>
    </div>
  );
}
