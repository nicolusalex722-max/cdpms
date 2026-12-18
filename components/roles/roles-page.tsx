// components/roles/roles-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, RotateCcw, Save } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Notice } from "@/components/shared/notice";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { RolesSummary } from "./roles-summary";
import { RolesTable } from "./roles-table";
import { RoleDetails } from "./role-details";
import { AssignedUsers } from "./assigned-users";
import { PermissionMatrix } from "./permission-matrix";
import { RoleForm } from "./role-form";
import { DeleteRoleDialog } from "./delete-role-dialog";
import { EmptyRoles } from "./empty-roles";
import { RoleActions } from "./role-actions";
import { ALL_PERMISSIONS, sameSet } from "@/lib/cdpms/permissions";
import { createRole, duplicateRole, roleDefs, toRows, usersOfRole } from "@/lib/cdpms/roles";
import type { Role, RoleFormValues, RoleRow } from "./types";

export function RolesPage() {
  // TODO: replace local state with your API / server actions, and allow only administrators here
  const [roles, setRoles] = useState<Role[]>(roleDefs);
  const [selectedId, setSelectedId] = useState(roleDefs[0].id);
  const [draft, setDraft] = useState<string[]>(roleDefs[0].permissions);

  const [form, setForm] = useState<{ open: boolean; role: Role | null }>({ open: false, role: null });
  const [deleting, setDeleting] = useState<RoleRow | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const rows = useMemo(() => toRows(roles), [roles]);
  const paginatedRows = useMemo(
    () => rows.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [rows, currentPage, pageSize],
  );
  const selected = roles.find((r) => r.id === selectedId) ?? roles[0];
  const selectedRow = rows.find((r) => r.id === selected?.id);
  const assigned = selected ? usersOfRole(selected.name) : [];

  const dirty = !!selected && !sameSet(draft, selected.permissions);
  const locked = !!selected?.builtIn && selected.name === "Administrator";

  function select(id: string) {
    const role = roles.find((r) => r.id === id);
    if (!role) return;
    setSelectedId(id);
    setDraft(role.permissions);
  }

  // Switching roles with unsaved permission changes needs a decision
  function requestSelect(id: string) {
    if (id === selectedId) return;
    if (dirty) setPendingId(id);
    else select(id);
  }

  function savePermissions() {
    setRoles((prev) => prev.map((r) => (r.id === selected.id ? { ...r, permissions: draft } : r)));
    setNotice(`Permissions for ${selected.name} were saved.`);
  }

  function handleSubmit(values: RoleFormValues) {
    if (form.role) {
      setRoles((prev) =>
        prev.map((r) =>
          r.id === form.role!.id
            ? { ...r, name: r.builtIn ? r.name : values.name.trim(), description: values.description.trim(), status: values.status }
            : r,
        ),
      );
      setNotice(`${form.role.name} was updated.`);
    } else {
      const created = createRole(values, roles);
      setRoles((prev) => [...prev, created]);
      setSelectedId(created.id);
      setDraft(created.permissions);
      setNotice(`${created.name} was created. Choose its permissions below.`);
    }
  }

  function handleDuplicate(row: RoleRow) {
    const source = roles.find((r) => r.id === row.id);
    if (!source) return;
    const copy = duplicateRole(source, roles);
    setRoles((prev) => [...prev, copy]);
    setSelectedId(copy.id);
    setDraft(copy.permissions);
    setNotice(`${copy.name} was created from ${source.name}.`);
  }

  function handleDelete(row: RoleRow) {
    const remaining = roles.filter((r) => r.id !== row.id);
    setRoles(remaining);
    if (row.id === selectedId) {
      setSelectedId(remaining[0].id);
      setDraft(remaining[0].permissions);
    }
    setDeleting(null);
    setNotice(`${row.name} was deleted.`);
  }

  const openEdit = (row: RoleRow) => setForm({ open: true, role: roles.find((r) => r.id === row.id) ?? null });
  const openCreate = () => setForm({ open: true, role: null });
  const requestDelete = (row: RoleRow) => setDeleting(row);

  const deleteBlockedReason = selectedRow
    ? selectedRow.builtIn
      ? "Built-in roles cannot be deleted"
      : selectedRow.users > 0
        ? "Reassign this role's users first"
        : null
    : null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Roles & Permissions"
        description="Manage user roles and control access to every module in the system."
        actions={
          <Button onClick={openCreate}>
            <Plus className="mr-2 h-4 w-4" /> Create Role
          </Button>
        }
      />

      {notice && <Notice onDismiss={() => setNotice(null)}>{notice}</Notice>}

      {roles.length === 0 || !selected || !selectedRow ? (
        <EmptyRoles onCreate={openCreate} />
      ) : (
        <>
          <RolesSummary roles={roles} rows={rows} />

          <RolesTable
            rows={paginatedRows}
            selectedId={selected.id}
            onSelect={(r) => requestSelect(r.id)}
            onEdit={openEdit}
            onDuplicate={handleDuplicate}
            onDelete={requestDelete}
          />

          <DataTablePagination
            totalCount={rows.length}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            recordLabel="roles"
          />

          <section className="space-y-4" aria-label={`${selected.name} role`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold">{selected.name}</h3>
              <RoleActions
                onEdit={() => openEdit(selectedRow)}
                onDuplicate={() => handleDuplicate(selectedRow)}
                onDelete={() => requestDelete(selectedRow)}
                deleteBlockedReason={deleteBlockedReason}
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <RoleDetails role={{ ...selectedRow, permissions: draft.length }} />
              <AssignedUsers users={assigned} />
            </div>
          </section>

          <section className="space-y-4" aria-label="Permissions">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold">Permissions</h3>
                <p className="text-xs text-muted-foreground">
                  {draft.length} of {ALL_PERMISSIONS.length} granted.{" "}
                  {locked
                    ? "The Administrator always has every permission."
                    : "Turning on any action also turns on View for that module."}
                </p>
              </div>

              {!locked && (
                <div className="flex items-center gap-2">
                  {dirty && <span className="text-xs font-medium text-warning-ink">Unsaved changes</span>}
                  <Button variant="outline" size="sm" disabled={!dirty} onClick={() => setDraft(selected.permissions)}>
                    <RotateCcw className="mr-2 h-4 w-4" /> Reset
                  </Button>
                  <Button size="sm" disabled={!dirty} onClick={savePermissions}>
                    <Save className="mr-2 h-4 w-4" /> Save Permissions
                  </Button>
                </div>
              )}
            </div>

            <PermissionMatrix value={draft} onChange={setDraft} locked={locked} />
          </section>
        </>
      )}

      <RoleForm
        open={form.open}
        onOpenChange={(open) => setForm((f) => ({ ...f, open }))}
        role={form.role}
        roles={roles}
        onSubmit={handleSubmit}
      />

      <DeleteRoleDialog role={deleting} onOpenChange={(open) => !open && setDeleting(null)} onConfirm={handleDelete} />

      <ConfirmDialog
        open={!!pendingId}
        onOpenChange={(open) => !open && setPendingId(null)}
        title="Discard unsaved changes?"
        description={`You changed the permissions for ${selected?.name ?? "this role"} but did not save them.`}
        confirmLabel="Discard changes"
        destructive
        onConfirm={() => {
          if (pendingId) select(pendingId);
          setPendingId(null);
        }}
      />
    </div>
  );
}
