// components/users/users-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Notice } from "@/components/shared/notice";
import { Button } from "@/components/ui/button";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { UsersSummary } from "./users-summary";
import { UserFilter } from "./user-filter";
import { UsersTable } from "./users-table";
import { UserProfile } from "./user-profile";
import { UserForm } from "./user-form";
import { DepartmentGrid } from "./department-card";
import { EmptyUsers } from "./empty-users";
import { DeleteUserDialog } from "./delete-user-dialog";
import { currentUser } from "@/lib/cdpms/user";
import {
  createUser,
  departmentSummaries,
  filterUsers,
  fullName,
  isLastActiveAdmin,
  isUserFiltered,
  updateUser,
  userRows,
} from "@/lib/cdpms/users";
import { DEFAULT_USER_FILTERS, type UserFilters, type UserFormValues, type UserRow } from "./types";

interface NoticeState {
  tone: "success" | "warning";
  text: string;
}

export function UsersPage() {
  // TODO: replace local state with your API / server actions
  const [users, setUsers] = useState<UserRow[]>(userRows);
  const [filters, setFilters] = useState<UserFilters>(DEFAULT_USER_FILTERS);

  const [form, setForm] = useState<{ open: boolean; user: UserRow | null }>({ open: false, user: null });
  const [profile, setProfile] = useState<UserRow | null>(null);
  const [deleting, setDeleting] = useState<UserRow | null>(null);
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const visible = useMemo(() => filterUsers(users, filters), [users, filters]);
  const paginatedUsers = useMemo(
    () => visible.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [visible, currentPage, pageSize],
  );
  const departments = useMemo(() => departmentSummaries(users), [users]);
  const dirty = isUserFiltered(filters);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const say = (tone: NoticeState["tone"], text: string) => setNotice({ tone, text });

  /** Protects the signed-in account and the last active administrator. */
  function guard(user: UserRow, action: string) {
    if (user.employeeId === currentUser.employeeId) {
      say("warning", `You cannot ${action} your own account.`);
      return false;
    }
    if (isLastActiveAdmin(users, user)) {
      say("warning", `${fullName(user)} is the last active administrator, so you cannot ${action} this account.`);
      return false;
    }
    return true;
  }

  function handleSubmit(values: UserFormValues) {
    if (form.user) {
      setUsers((prev) => prev.map((u) => (u.id === form.user!.id ? updateUser(u, values) : u)));
      say("success", `${values.firstName} ${values.lastName} was updated.`);
    } else {
      setUsers((prev) => [createUser(values), ...prev]);
      say("success", `${values.firstName} ${values.lastName} was added.`);
    }
  }

  function handleToggleStatus(user: UserRow) {
    const deactivating = user.status === "Active";
    if (deactivating && !guard(user, "deactivate")) return;

    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, status: deactivating ? "Inactive" : "Active" } : u)),
    );
    say("success", `${fullName(user)} was ${deactivating ? "deactivated" : "activated"}.`);
  }

  function handleResetPassword(user: UserRow) {
    // TODO: call your auth API to send a reset link
    say("success", `A password reset link will be sent to ${user.email}.`);
  }

  function requestDelete(user: UserRow) {
    if (guard(user, "delete")) setDeleting(user);
  }

  function confirmDelete(user: UserRow) {
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
    setDeleting(null);
    say("success", `${fullName(user)} was deleted.`);
  }

  const openAdd = () => setForm({ open: true, user: null });
  const openEdit = (user: UserRow) => {
    setProfile(null);
    setForm({ open: true, user });
  };

  return (
    <div className="w-full max-w-full min-w-0 space-y-6">
      <PageHeader
        title="Users"
        description="Manage users, departments and system access."
        actions={
          <Button onClick={openAdd}>
            <Plus className="mr-2 h-4 w-4" /> Add User
          </Button>
        }
      />

      {notice && (
        <Notice tone={notice.tone} onDismiss={() => setNotice(null)}>
          {notice.text}
        </Notice>
      )}

      <UsersSummary users={users} />

      <section className="space-y-6">
        <h3 className="font-semibold">Departments</h3>
        <DepartmentGrid
          departments={departments}
          selected={filters.department}
          onSelect={(name) =>
            setFilters((f) => ({ ...f, department: f.department === name ? "all" : name }))
          }
        />
      </section>

      <section className="space-y-4">
        <h3 className="font-semibold">All Users</h3>

        <UserFilter
          value={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_USER_FILTERS)}
          dirty={dirty}
        />

        {paginatedUsers.length === 0 ? (
          <EmptyUsers
            filtered={users.length > 0 && dirty}
            onAdd={openAdd}
            onReset={() => setFilters(DEFAULT_USER_FILTERS)}
          />
        ) : (
          <>
            <UsersTable
              users={paginatedUsers}
              onView={setProfile}
              onEdit={openEdit}
              onResetPassword={handleResetPassword}
              onToggleStatus={handleToggleStatus}
              onDelete={requestDelete}
            />

            <DataTablePagination
              totalCount={visible.length}
              pageSize={pageSize}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
              recordLabel="users"
            />
          </>
        )}
      </section>

      <UserProfile user={profile} onOpenChange={(open) => !open && setProfile(null)} onEdit={openEdit} />

      <UserForm
        open={form.open}
        onOpenChange={(open) => setForm((f) => ({ ...f, open }))}
        user={form.user}
        existing={users}
        onSubmit={handleSubmit}
      />

      <DeleteUserDialog
        user={deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
