// components/settings/security-settings.tsx
"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { passwordStrength } from "@/lib/cdpms/settings";
import { cn } from "@/lib/utils";
import { Field, SettingRow, SettingsCard } from "./settings-card";
import type { SectionProps } from "./types";

const STRENGTH = [
  { label: "Enter a password", bar: "bg-muted" },
  { label: "Weak", bar: "bg-destructive" },
  { label: "Fair", bar: "bg-warning" },
  { label: "Good", bar: "bg-info" },
  { label: "Strong", bar: "bg-success" },
];

type Errors = Partial<Record<"current" | "next" | "confirm", string>>;

export function SecuritySettings({ notify }: SectionProps) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [twoFactor, setTwoFactor] = useState(false);
  const [signOutOpen, setSignOutOpen] = useState(false);

  const strength = passwordStrength(next);

  function submit(e: FormEvent) {
    e.preventDefault();
    const err: Errors = {};
    if (!current) err.current = "Enter your current password.";
    if (next.length < 8) err.next = "Use at least 8 characters.";
    else if (next === current) err.next = "Choose a password different from the current one.";
    if (confirm !== next) err.confirm = "Passwords do not match.";
    setErrors(err);
    if (Object.keys(err).length) return;

    // TODO: call your auth API
    setCurrent("");
    setNext("");
    setConfirm("");
    notify("Your password was changed.");
  }

  return (
    <div className="space-y-6">
      <form onSubmit={submit} noValidate>
        <SettingsCard
          title="Change Password"
          description="Use a password you do not use anywhere else."
          footer={<Button type="submit" disabled={!current && !next && !confirm}>Change Password</Button>}
        >
          <Field id="sec-current" label="Current Password" error={errors.current}>
            <Input id="sec-current" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} aria-invalid={!!errors.current} />
          </Field>

          <Field id="sec-new" label="New Password" error={errors.next}>
            <Input id="sec-new" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} aria-invalid={!!errors.next} />
            <div className="flex items-center gap-2 pt-1" aria-live="polite">
              <div className="flex flex-1 gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <span key={i} className={cn("h-1.5 flex-1 rounded-full", i <= strength ? STRENGTH[strength].bar : "bg-muted")} />
                ))}
              </div>
              <span className="w-28 text-right text-xs text-muted-foreground">{STRENGTH[strength].label}</span>
            </div>
          </Field>

          <Field id="sec-confirm" label="Confirm Password" error={errors.confirm}>
            <Input id="sec-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} aria-invalid={!!errors.confirm} />
          </Field>
        </SettingsCard>
      </form>

      <SettingsCard
        title="Sign-in Protection"
        footer={<Button variant="outline" onClick={() => setSignOutOpen(true)}>Sign Out All Devices</Button>}
      >
        <SettingRow
          id="sec-2fa"
          label="Two-Factor Authentication"
          description="Ask for a code from your phone when signing in."
        >
          <Switch
            id="sec-2fa"
            checked={twoFactor}
            onCheckedChange={(v) => {
              setTwoFactor(v); // TODO: start authenticator setup before enabling
              notify(v ? "Two-factor authentication turned on." : "Two-factor authentication turned off.");
            }}
          />
        </SettingRow>
      </SettingsCard>

      <ConfirmDialog
        open={signOutOpen}
        onOpenChange={setSignOutOpen}
        title="Sign out of all devices?"
        description="You will be signed out everywhere, including this device, and will need to sign in again."
        confirmLabel="Sign out everywhere"
        onConfirm={() => notify("All other sessions were ended.")}
      />
    </div>
  );
}
