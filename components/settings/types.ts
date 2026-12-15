// components/settings/types.ts

export type SettingsSectionId =
  | "profile"
  | "account"
  | "appearance"
  | "security"
  | "notifications"
  | "organization"
  | "system"
  | "about";

/** Passed to every section so it can report the result of an action. */
export interface SectionProps {
  notify: (message: string, tone?: "success" | "warning") => void;
}

export interface AppearancePrefs extends Record<string, unknown> {
  sidebar: "expanded" | "collapsed";
  density: "comfortable" | "compact";
  language: "en" | "sw";
}

export const DEFAULT_APPEARANCE: AppearancePrefs = {
  sidebar: "expanded",
  density: "comfortable",
  language: "en",
};

export interface NotificationPrefs extends Record<string, unknown> {
  email: boolean;
  system: boolean;
  performance: boolean;
  deadlines: boolean;
  reports: boolean;
  weekly: boolean;
  monthly: boolean;
}

export const DEFAULT_NOTIFICATION_PREFS: NotificationPrefs = {
  email: true,
  system: true,
  performance: true,
  deadlines: true,
  reports: true,
  weekly: true,
  monthly: true,
};
