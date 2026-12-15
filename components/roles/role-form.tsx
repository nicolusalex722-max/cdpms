// components/roles/role-form.tsx
"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { isNameTaken } from "@/lib/cdpms/roles";
import type { Role, RoleFormValues, RoleStatus } from "./types";

interface RoleFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pass a role to edit it; omit to create one. */
  role?: Role | null;
  /** Used to reject duplicate names and to offer "copy permissions from". */
  roles?: Role[];
  onSubmit?: (values: RoleFormValues) => void;
}

export function RoleForm({ open, onOpenChange, role, roles = [], onSubmit }: RoleFormProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{role ? "Edit Role" : "Create Role"}</DialogTitle>
          <DialogDescription>
            {role ? "Change the role's details. Use the matrix to change what it can do." : "Name the role, then choose its permissions in the matrix."}
          </DialogDescription>
        </DialogHeader>

        {/* Dialog content unmounts on close, so the form resets each time */}
        <RoleFormBody
          role={role}
          roles={roles}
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

function RoleFormBody({
  role,
  roles,
  onCancel,
  onSubmit,
}: {
  role?: Role | null;
  roles: Role[];
  onCancel: () => void;
  onSubmit: (v: RoleFormValues) => void;
}) {
  const [name, setName] = useState(role?.name ?? "");
  const [description, setDescription] = useState(role?.description ?? "");
  const [status, setStatus] = useState<RoleStatus>(role?.status ?? "Active");
  const [copyFromId, setCopyFromId] = useState("none");
  const [errors, setErrors] = useState<{ name?: string; description?: string }>({});

  // The Administrator must stay active so someone can always manage access
  const isAdminRole = role?.builtIn && role.name === "Administrator";

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 3) next.name = "Use at least 3 characters.";
    else if (isNameTaken(roles, name, role?.id)) next.name = "A role with this name already exists.";
    if (!description.trim()) next.description = "Describe what this role is for.";
    setErrors(next);
    if (Object.keys(next).length) return;

    onSubmit({ name, description, status, copyFromId: copyFromId === "none" ? undefined : copyFromId });
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field id="role-name" label="Role Name" error={errors.name} hint={role?.builtIn ? "Built-in roles cannot be renamed." : undefined}>
        <Input id="role-name" value={name} disabled={role?.builtIn} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
      </Field>

      <Field id="role-desc" label="Description" error={errors.description}>
        <Textarea id="role-desc" value={description} onChange={(e) => setDescription(e.target.value)} aria-invalid={!!errors.description} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="role-status" label="Status" hint={isAdminRole ? "The Administrator role must stay active." : undefined}>
          <Select value={status} onValueChange={(v) => setStatus(v as RoleStatus)} disabled={isAdminRole}>
            <SelectTrigger id="role-status" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        {!role && (
          <Field id="role-copy" label="Start from" hint="Copy the permissions of an existing role.">
            <Select value={copyFromId} onValueChange={setCopyFromId}>
              <SelectTrigger id="role-copy" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No permissions</SelectItem>
                {roles.map((r) => <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
        )}
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{role ? "Save changes" : "Create role"}</Button>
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
