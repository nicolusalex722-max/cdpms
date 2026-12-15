// components/users/user-form.tsx
"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DEPARTMENTS,
  ROLE_HINT,
  USER_ROLES,
  USER_STATUSES,
  type UserFormValues,
  type UserRole,
  type UserRow,
  type UserStatus,
} from "./types";

interface UserFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pass a user to edit; omit to create. */
  user?: UserRow | null;
  /** Used to reject duplicate employee IDs and emails. */
  existing?: UserRow[];
  onSubmit?: (values: UserFormValues) => void;
}

export function UserForm({ open, onOpenChange, user, existing = [], onSubmit }: UserFormProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{user ? "Edit User" : "Add User"}</DialogTitle>
          <DialogDescription>
            {user ? "Update this person's details and access." : "Create an account and assign a role."}
          </DialogDescription>
        </DialogHeader>

        {/* Dialog content unmounts on close, so the form resets each time */}
        <UserFormBody
          user={user}
          existing={existing}
          onCancel={() => onOpenChange(false)}
          onSubmit={(v) => {
            onSubmit?.(v);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

type Errors = Partial<Record<keyof UserFormValues | "confirm", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9\s-]{9,15}$/;

function UserFormBody({
  user,
  existing,
  onCancel,
  onSubmit,
}: {
  user?: UserRow | null;
  existing: UserRow[];
  onCancel: () => void;
  onSubmit: (v: UserFormValues) => void;
}) {
  const [v, setV] = useState<UserFormValues>({
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    employeeId: user?.employeeId ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "+255",
    department: user?.department ?? "",
    position: user?.position ?? "",
    office: user?.office ?? "",
    role: user?.role ?? "Community Development Officer",
    status: user?.status ?? "Active",
    password: "",
  });
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const set = <K extends keyof UserFormValues>(key: K, value: UserFormValues[K]) =>
    setV((prev) => ({ ...prev, [key]: value }));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const others = existing.filter((x) => x.id !== user?.id);
    const next: Errors = {};

    if (!v.firstName.trim()) next.firstName = "Required.";
    if (!v.lastName.trim()) next.lastName = "Required.";
    if (!v.employeeId.trim()) next.employeeId = "Required.";
    else if (others.some((x) => x.employeeId.toLowerCase() === v.employeeId.trim().toLowerCase()))
      next.employeeId = "This employee ID is already in use.";
    if (!EMAIL.test(v.email)) next.email = "Enter a valid email address.";
    else if (others.some((x) => x.email.toLowerCase() === v.email.trim().toLowerCase()))
      next.email = "This email is already in use.";
    if (!PHONE.test(v.phone)) next.phone = "Enter a valid phone number.";
    if (!v.department) next.department = "Select a department.";
    if (!v.position.trim()) next.position = "Required.";
    if (!user) {
      if ((v.password ?? "").length < 8) next.password = "Use at least 8 characters.";
      if (confirm !== v.password) next.confirm = "Passwords do not match.";
    }

    setErrors(next);
    if (Object.keys(next).length) return;

    onSubmit({
      ...v,
      firstName: v.firstName.trim(),
      lastName: v.lastName.trim(),
      employeeId: v.employeeId.trim().toUpperCase(),
      email: v.email.trim(),
      position: v.position.trim(),
      office: v.office.trim(),
      password: user ? undefined : v.password,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="firstName" label="First Name" error={errors.firstName}>
          <Input id="firstName" value={v.firstName} onChange={(e) => set("firstName", e.target.value)} aria-invalid={!!errors.firstName} />
        </Field>
        <Field id="lastName" label="Last Name" error={errors.lastName}>
          <Input id="lastName" value={v.lastName} onChange={(e) => set("lastName", e.target.value)} aria-invalid={!!errors.lastName} />
        </Field>
        <Field id="employeeId" label="Employee ID" error={errors.employeeId}>
          <Input id="employeeId" placeholder="EMP009" value={v.employeeId} onChange={(e) => set("employeeId", e.target.value)} aria-invalid={!!errors.employeeId} />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone}>
          <Input id="phone" type="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="email" label="Email" error={errors.email}>
            <Input id="email" type="email" value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} />
          </Field>
        </div>
      </div>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-sm font-semibold">Work details</legend>

        <Field id="department" label="Department" error={errors.department}>
          <Select value={v.department} onValueChange={(x) => set("department", x)}>
            <SelectTrigger id="department" className="w-full" aria-invalid={!!errors.department}>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {DEPARTMENTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>
        <Field id="position" label="Position" error={errors.position}>
          <Input id="position" value={v.position} onChange={(e) => set("position", e.target.value)} aria-invalid={!!errors.position} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="office" label="Office (Kituo cha kazi)">
            <Input id="office" value={v.office} onChange={(e) => set("office", e.target.value)} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-sm font-semibold">Access</legend>

        <Field id="role" label="Role" hint={ROLE_HINT[v.role]}>
          <Select value={v.role} onValueChange={(x) => set("role", x as UserRole)}>
            <SelectTrigger id="role" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              {USER_ROLES.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>
        <Field id="status" label="Status">
          <Select value={v.status} onValueChange={(x) => set("status", x as UserStatus)}>
            <SelectTrigger id="status" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              {USER_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>

        {!user && (
          <>
            <Field id="password" label="Temporary Password" error={errors.password} hint="The user should change it after first sign-in.">
              <Input id="password" type="password" autoComplete="new-password" value={v.password} onChange={(e) => set("password", e.target.value)} aria-invalid={!!errors.password} />
            </Field>
            <Field id="confirm" label="Confirm Password" error={errors.confirm}>
              <Input id="confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} aria-invalid={!!errors.confirm} />
            </Field>
          </>
        )}
      </fieldset>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{user ? "Save changes" : "Create user"}</Button>
      </DialogFooter>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p className="text-xs text-destructive">{error}</p>
      ) : (
        hint && <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}
