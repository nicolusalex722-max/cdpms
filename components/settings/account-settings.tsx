// components/settings/account-settings.tsx
"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { UserRoleBadge } from "@/components/users/user-role-badge";
import { UserStatusBadge } from "@/components/users/user-status-badge";
import { getProfile } from "@/lib/cdpms/settings";
import { Field, InfoItem, InfoList, SettingsCard } from "./settings-card";
import type { SectionProps } from "./types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AccountSettings({ notify }: SectionProps) {
  const profile = getProfile();
  const saved = { username: profile.email.split("@")[0], email: profile.email };

  const [username, setUsername] = useState(saved.username);
  const [email, setEmail] = useState(saved.email);
  const [errors, setErrors] = useState<{ username?: string; email?: string }>({});
  const [confirmOpen, setConfirmOpen] = useState(false);

  const dirty = username !== saved.username || email !== saved.email;

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (username.trim().length < 3) next.username = "Use at least 3 characters.";
    if (!EMAIL.test(email)) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // TODO: save to your API; changing the email should send a verification link
    notify(email !== saved.email ? `A verification link was sent to ${email}.` : "Your account was updated.");
  }

  return (
    <>
      <form onSubmit={submit} noValidate>
        <SettingsCard
          title="Account"
          description="Sign-in details and access level."
          footer={
            <>
              <Button type="submit" disabled={!dirty}>Save Changes</Button>
              <Button type="button" variant="outline" className="ml-auto text-destructive hover:text-destructive" onClick={() => setConfirmOpen(true)}>
                Request Deactivation
              </Button>
            </>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="acc-username" label="Username" error={errors.username}>
              <Input id="acc-username" value={username} onChange={(e) => setUsername(e.target.value)} aria-invalid={!!errors.username} />
            </Field>
            <Field id="acc-email" label="Email Address" error={errors.email}>
              <Input id="acc-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} />
            </Field>
          </div>

          <InfoList className="border-t pt-5">
            <InfoItem label="Account Status"><UserStatusBadge status={profile.status} /></InfoItem>
            <InfoItem label="Role"><UserRoleBadge role={profile.role} /></InfoItem>
            <InfoItem label="Department">{profile.department}</InfoItem>
            <InfoItem label="Date Joined">{profile.dateJoined}</InfoItem>
            <InfoItem label="Last Login">{profile.lastLogin}</InfoItem>
          </InfoList>
        </SettingsCard>
      </form>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        destructive
        title="Request account deactivation?"
        description="An administrator will review your request. Your account stays active until they approve it."
        confirmLabel="Send request"
        onConfirm={() => notify("Your deactivation request was sent to an administrator.")}
      />
    </>
  );
}
