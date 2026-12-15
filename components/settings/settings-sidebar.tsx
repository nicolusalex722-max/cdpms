// components/settings/settings-sidebar.tsx

import {
  Bell,
  Building2,
  Cog,
  Info,
  Palette,
  Settings as SettingsIcon,
  Shield,
  User,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SettingsSectionId } from "./types";

export const SECTIONS: { id: SettingsSectionId; label: string; icon: LucideIcon }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "account", label: "Account", icon: SettingsIcon },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "organization", label: "Organization", icon: Building2 },
  { id: "system", label: "System", icon: Cog },
  { id: "about", label: "About", icon: Info },
];

interface SettingsSidebarProps {
  active: SettingsSectionId;
  onSelect: (id: SettingsSectionId) => void;
}

/** Vertical list on large screens, a scrollable row on small ones. */
export function SettingsSidebar({ active, onSelect }: SettingsSidebarProps) {
  return (
    <nav
      aria-label="Settings sections"
      className="flex gap-1 overflow-x-auto pb-1 lg:sticky lg:top-24 lg:flex-col lg:self-start lg:overflow-visible lg:pb-0"
    >
      {SECTIONS.map(({ id, label, icon: Icon }) => {
        const current = id === active;

        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            aria-current={current ? "page" : undefined}
            className={cn(
              "relative flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              current
                ? "bg-secondary font-semibold text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {current && <span aria-hidden className="absolute left-0 top-1.5 hidden h-[calc(100%-12px)] w-1 rounded-full bg-gold lg:block" />}
            <Icon className="h-4 w-4" />
            {label}
          </button>
        );
      })}
    </nav>
  );
}
