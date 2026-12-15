// lib/cdpms/users.ts

import { initials } from "./user";
import {
  DEFAULT_USER_FILTERS,
  DEPARTMENTS,
  type DepartmentSummary,
  type UserFilters,
  type UserFormValues,
  type UserRow,
} from "@/components/users/types";

export const fullName = (u: Pick<UserRow, "firstName" | "lastName">) => `${u.firstName} ${u.lastName}`;
export const userInitials = (u: Pick<UserRow, "firstName" | "lastName">) => initials(fullName(u));

export function summarizeUsers(users: UserRow[]) {
  const active = users.filter((u) => u.status === "Active").length;
  return {
    total: users.length,
    active,
    activeShare: users.length ? Math.round((active / users.length) * 100) : 0,
    departments: DEPARTMENTS.length,
    admins: users.filter((u) => u.role === "Administrator").length,
  };
}

export const isUserFiltered = (f: UserFilters) =>
  (Object.keys(DEFAULT_USER_FILTERS) as (keyof UserFilters)[]).some((k) => f[k] !== DEFAULT_USER_FILTERS[k]);

export function filterUsers(users: UserRow[], f: UserFilters) {
  const q = f.query.trim().toLowerCase();
  return users.filter(
    (u) =>
      (!q ||
        fullName(u).toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.employeeId.toLowerCase().includes(q)) &&
      (f.department === "all" || u.department === f.department) &&
      (f.role === "all" || u.role === f.role) &&
      (f.status === "all" || u.status === f.status),
  );
}

/** Department head per unit (user id). Replace with a real relation. */
const MANAGERS: Record<string, string> = {
  "Community Development": "u1",
  Planning: "u2",
  Administration: "u3",
  Health: "u5",
};

/** Counts and status are derived from the user list so they never drift. */
export function departmentSummaries(users: UserRow[]): DepartmentSummary[] {
  return DEPARTMENTS.map((name) => {
    const members = users.filter((u) => u.department === name);
    const head = users.find((u) => u.id === MANAGERS[name]);
    const activeUsers = members.filter((u) => u.status === "Active").length;
    return {
      name,
      users: members.length,
      activeUsers,
      manager: head ? fullName(head) : null,
      status: activeUsers > 0 ? "Active" : "Inactive",
    };
  });
}

/** True when removing/deactivating this user would leave no active administrator. */
export const isLastActiveAdmin = (users: UserRow[], user: UserRow) =>
  user.role === "Administrator" &&
  !users.some((u) => u.id !== user.id && u.role === "Administrator" && u.status === "Active");

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export function createUser(v: UserFormValues): UserRow {
  const { password: _password, ...rest } = v; // handled by your auth backend
  return {
    ...rest,
    id: crypto.randomUUID(),
    lastLogin: "Never",
    dateJoined: today(),
    assignedGoals: 0,
    score: null,
  };
}

export function updateUser(user: UserRow, v: UserFormValues): UserRow {
  const { password: _password, ...rest } = v;
  return { ...user, ...rest };
}

const u = (
  id: string, firstName: string, lastName: string, employeeId: string, department: string,
  role: UserRow["role"], position: string, status: UserRow["status"], lastLogin: string,
  dateJoined: string, assignedGoals: number, score: number | null, office = "Halmashauri ya Jiji la Mbeya",
): UserRow => ({
  id, firstName, lastName, employeeId, department, role, position, status, lastLogin, dateJoined,
  assignedGoals, score, office,
  email: `${firstName}.${lastName}@example.go.tz`.toLowerCase(),
  phone: `+2557000000${id.slice(1).padStart(2, "0")}`,
});

/** Sample data — replace with API / database results. */
export const userRows: UserRow[] = [
  u("u1", "Nicolaus", "Zilibanda", "EMP001", "Community Development", "Community Development Officer", "Community Development Officer", "Active", "Today", "10 Jan 2024", 6, 81),
  u("u2", "Amina", "Juma", "EMP002", "Planning", "Supervisor", "Planning Officer", "Active", "Yesterday", "12 May 2023", 4, 88),
  u("u3", "Joseph", "Mwakyusa", "EMP003", "Administration", "Administrator", "System Administrator", "Active", "Today", "03 Feb 2022", 0, null),
  u("u4", "Neema", "Kileo", "EMP004", "Community Development", "Data Entry Officer", "Records Assistant", "Active", "2 days ago", "21 Aug 2024", 5, 76),
  u("u5", "Ali", "Hassan", "EMP005", "Health", "Supervisor", "Health Officer", "Active", "3 days ago", "15 Mar 2021", 3, 90),
  u("u6", "Grace", "Nuru", "EMP006", "Finance", "Viewer", "Accounts Assistant", "Inactive", "3 weeks ago", "09 Sep 2023", 0, null),
  u("u7", "Peter", "Mushi", "EMP007", "Community Development", "Community Development Officer", "Community Development Officer", "Suspended", "2 months ago", "30 Jun 2022", 4, 58),
  u("u8", "Fatuma", "Said", "EMP008", "Planning", "Data Entry Officer", "Data Clerk", "Pending", "Never", "01 Dec 2025", 0, null),
];
