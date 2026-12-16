// lib/cdpms/roles.ts

import { ALL_PERMISSIONS, grant } from "./permissions";
import { userRows } from "./users";
import { ROLE_HINT } from "@/components/users/types";
import type { Role, RoleFormValues, RoleRow } from "@/components/roles/types";
import type { UserRow } from "@/components/users/types";

/** Built-in roles match the roles the Users module assigns. */
const builtIn = (id: string, name: keyof typeof ROLE_HINT, createdDate: string, permissions: string[]): Role => ({
  id, name, description: ROLE_HINT[name], permissions, createdDate, status: "Active", builtIn: true,
});

/** Sample data — replace with API / database results. */
export const roleDefs: Role[] = [
  builtIn("r1", "Administrator", "01 Jan 2024", ALL_PERMISSIONS),
  builtIn("r2", "Supervisor", "02 Jan 2024", grant({
    dashboard: [], planning: ["Create", "Update"], assignments: ["Create", "Update", "Reassign", "Delete"], activities: [], approvals: ["Approve", "Reject", "Return"],
    evidence: [], performance: [], reports: ["Generate", "Export"], notifications: ["Send"],
    users: [], settings: ["Update"],
  })),
  builtIn("r3", "Community Development Officer", "03 Jan 2024", grant({
    dashboard: [], planning: ["Create", "Update"], assignments: [], activities: ["Create", "Edit", "Submit"],
    evidence: ["Upload", "Delete"], performance: [], reports: ["Generate", "Export"],
    notifications: [], settings: ["Update"],
  })),
  builtIn("r4", "Data Entry Officer", "04 Jan 2024", grant({
    dashboard: [], planning: [], assignments: [], activities: ["Create", "Edit", "Submit"], evidence: ["Upload"],
    reports: [], notifications: [], settings: [],
  })),
  builtIn("r5", "Viewer", "05 Jan 2024", grant({
    dashboard: [], planning: [], assignments: [], activities: [], approvals: [], evidence: [], performance: [],
    reports: [], notifications: [], settings: [],
  })),
];

export const usersOfRole = (name: string, users: UserRow[] = userRows) => users.filter((u) => u.role === name);

export function toRows(roles: Role[], users: UserRow[] = userRows): RoleRow[] {
  return roles.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    users: usersOfRole(r.name, users).length,
    permissions: r.permissions.length,
    createdDate: r.createdDate,
    status: r.status,
    builtIn: r.builtIn,
  }));
}

export function summarizeRoles(roles: Role[], rows: RoleRow[]) {
  return {
    roles: roles.length,
    available: ALL_PERMISSIONS.length,
    assigned: rows.reduce((sum, r) => sum + r.users, 0),
    custom: roles.filter((r) => !r.builtIn).length,
  };
}

export const isNameTaken = (roles: Role[], name: string, ignoreId?: string) =>
  roles.some((r) => r.id !== ignoreId && r.name.toLowerCase() === name.trim().toLowerCase());

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export function createRole(v: RoleFormValues, roles: Role[]): Role {
  const template = roles.find((r) => r.id === v.copyFromId);
  return {
    id: crypto.randomUUID(),
    name: v.name.trim(),
    description: v.description.trim(),
    permissions: template ? [...template.permissions] : [],
    createdDate: today(),
    status: v.status,
    builtIn: false,
  };
}

export function duplicateRole(role: Role, roles: Role[]): Role {
  let name = `${role.name} (copy)`;
  for (let i = 2; isNameTaken(roles, name); i++) name = `${role.name} (copy ${i})`;
  return { ...role, id: crypto.randomUUID(), name, permissions: [...role.permissions], createdDate: today(), builtIn: false };
}

export const roleRows: RoleRow[] = toRows(roleDefs);
