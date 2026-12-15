// components/settings/appearance-settings.tsx
"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { applyDensity, setSidebarCookie, useLocalPreference } from "@/lib/cdpms/preferences";
import { Field, SettingsCard } from "./settings-card";
import { DEFAULT_APPEARANCE, type AppearancePrefs, type SectionProps } from "./types";

const THEMES: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export function AppearanceSettings({ notify }: SectionProps) {
  const { theme, setTheme } = useTheme();
  const [prefs, update] = useLocalPreference<AppearancePrefs>("appearance", DEFAULT_APPEARANCE);

  // The theme is only known on the client
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  function change(patch: Partial<AppearancePrefs>, message: string) {
    update(patch);
    if (patch.density) applyDensity(patch.density);
    if (patch.sidebar) setSidebarCookie(patch.sidebar === "expanded");
    notify(message);
  }

  return (
    <SettingsCard title="Appearance" description="Choices are saved on this device and apply immediately.">
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Theme</legend>
        <RadioGroup
          value={mounted ? (theme ?? "system") : "system"}
          onValueChange={(v) => {
            setTheme(v);
            notify(`Theme set to ${v}.`);
          }}
          className="grid gap-3 sm:grid-cols-3"
        >
          {THEMES.map(({ value, label, icon: Icon }) => (
            <Label
              key={value}
              htmlFor={`theme-${value}`}
              className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 font-normal transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
            >
              <RadioGroupItem value={value} id={`theme-${value}`} />
              <Icon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{label}</span>
            </Label>
          ))}
        </RadioGroup>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="pref-sidebar" label="Sidebar" hint="How the sidebar looks when you open the app.">
          <Select value={prefs.sidebar} onValueChange={(v) => change({ sidebar: v as AppearancePrefs["sidebar"] }, "Sidebar preference saved.")}>
            <SelectTrigger id="pref-sidebar" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="expanded">Expanded</SelectItem>
              <SelectItem value="collapsed">Collapsed</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field id="pref-density" label="Density" hint="Compact fits more rows in tables.">
          <Select value={prefs.density} onValueChange={(v) => change({ density: v as AppearancePrefs["density"] }, "Density updated.")}>
            <SelectTrigger id="pref-density" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="comfortable">Comfortable</SelectItem>
              <SelectItem value="compact">Compact</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field id="pref-language" label="Language" hint="Report headings already follow the official Swahili forms. Full interface translation is not available yet.">
          <Select value={prefs.language} onValueChange={(v) => change({ language: v as AppearancePrefs["language"] }, "Language preference saved.")}>
            <SelectTrigger id="pref-language" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="sw">Kiswahili</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </div>
    </SettingsCard>
  );
}
