// components/settings/profile-settings.tsx
"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fullName } from "@/lib/cdpms/users";
import { initials } from "@/lib/cdpms/user";
import { getProfile } from "@/lib/cdpms/settings";
import { Field, InfoItem, InfoList, SettingsCard } from "./settings-card";
import type { SectionProps } from "./types";

const PHONE = /^\+?[0-9\s-]{9,15}$/;
const MAX_AVATAR = 2 * 1024 * 1024;

export function ProfileSettings({ notify }: SectionProps) {
  const profile = getProfile();
  const saved = { name: fullName(profile), phone: profile.phone };

  const [name, setName] = useState(saved.name);
  const [phone, setPhone] = useState(saved.phone);
  const [avatar, setAvatar] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const fileRef = useRef<HTMLInputElement>(null);

  const dirty = name !== saved.name || phone !== saved.phone || avatar !== "";

  function pickAvatar(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return notify("Choose an image file.", "warning");
    if (file.size > MAX_AVATAR) return notify("The image must be smaller than 2 MB.", "warning");
    setAvatar(URL.createObjectURL(file)); // TODO: upload to storage and save the URL
  }

  function reset() {
    setName(saved.name);
    setPhone(saved.phone);
    setAvatar("");
    setErrors({});
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().split(/\s+/).length < 2) next.name = "Enter your first and last name.";
    if (!PHONE.test(phone)) next.phone = "Enter a valid phone number.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // TODO: save to your API
    notify("Your profile was updated.");
  }

  return (
    <form onSubmit={submit} noValidate>
      <SettingsCard
        title="Profile"
        description="Your personal details as they appear on reports."
        footer={
          <>
            <Button type="submit" disabled={!dirty}>Save Changes</Button>
            <Button type="button" variant="outline" disabled={!dirty} onClick={reset}>Cancel</Button>
          </>
        }
      >
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={avatar} alt="" />
            <AvatarFallback className="bg-primary text-lg font-semibold text-primary-foreground">
              {initials(name)}
            </AvatarFallback>
          </Avatar>

          <div>
            <input ref={fileRef} type="file" accept="image/*" className="sr-only" aria-label="Upload avatar" onChange={pickAvatar} />
            <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              Change Avatar
            </Button>
            <p className="mt-1 text-xs text-muted-foreground">JPG or PNG, up to 2 MB.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="profile-name" label="Full Name" error={errors.name}>
            <Input id="profile-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
          </Field>
          <Field id="profile-phone" label="Phone" error={errors.phone}>
            <Input id="profile-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} />
          </Field>
        </div>

        <div className="space-y-3 border-t pt-5">
          <div>
            <h3 className="text-sm font-semibold">Employment details</h3>
            <p className="text-xs text-muted-foreground">Set by your administrator. Contact them to request a change.</p>
          </div>
          <InfoList>
            <InfoItem label="Employee ID">{profile.employeeId}</InfoItem>
            <InfoItem label="Position">{profile.position}</InfoItem>
            <InfoItem label="Department">{profile.department}</InfoItem>
            <InfoItem label="Office Location">{profile.office}</InfoItem>
          </InfoList>
        </div>
      </SettingsCard>
    </form>
  );
}
