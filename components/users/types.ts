// components/users/types.ts

export type UserRole =
  | "Administrator"
  | "Supervisor"
  | "Community Development Officer"
  | "Data Entry Officer"
  | "Viewer";

export type UserStatus = "Active" | "Inactive" | "Suspended" | "Pending";

export const USER_ROLES: UserRole[] = [
  "Administrator",
  "Supervisor",
  "Community Development Officer",
  "Data Entry Officer",
  "Viewer",
];

export const USER_STATUSES: UserStatus[] = ["Active", "Inactive", "Suspended", "Pending"];

export const DEPARTMENTS = [
  "Community Development",
  "Planning",
  "Finance",
  "Administration",
  "Health",
] as const;

export const ROLE_HINT: Record<UserRole, string> = {
  Administrator: "Full access, including user management.",
  Supervisor: "Reviews and approves reports for the department.",
  "Community Development Officer": "Plans goals and submits quarterly reports.",
  "Data Entry Officer": "Enters quarterly results on behalf of officers.",
  Viewer: "Read-only access to dashboards and reports.",
};

export interface UserRow {
  id: string;
  firstName: string;
  lastName: string;
  employeeId: string;
  department: string;
  role: UserRole;
  email: string;
  phone: string;
  status: UserStatus;
  lastLogin: string;
  position: string;
  office: string;
  dateJoined: string;
  assignedGoals: number;
  /** Composite performance score (0–100), null when not applicable */
  score: number | null;
}

export interface DepartmentSummary {
  name: string;
  users: number;
  activeUsers: number;
  manager: string | null;
  status: "Active" | "Inactive";
}

export interface UserFormValues {
  firstName: string;
  lastName: string;
  employeeId: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  office: string;
  role: UserRole;
  status: UserStatus;
  /** Only sent when creating a user. Hash on the server; never store it in the row. */
  password?: string;
}

export interface UserFilters {
  query: string;
  department: string | "all";
  role: UserRole | "all";
  status: UserStatus | "all";
}

export const DEFAULT_USER_FILTERS: UserFilters = {
  query: "",
  department: "all",
  role: "all",
  status: "all",
};
