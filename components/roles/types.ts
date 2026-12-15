// components/roles/types.ts

export type RoleStatus = "Active" | "Inactive";

/** A role and the permissions it grants. */
export interface Role {
  id: string;
  name: string;
  description: string;
  /** Permission keys, e.g. "activities.submit" */
  permissions: string[];
  createdDate: string;
  status: RoleStatus;
  /** Built-in roles cannot be renamed or deleted */
  builtIn: boolean;
}

/** What the table shows: counts are calculated, never typed in. */
export interface RoleRow {
  id: string;
  name: string;
  description: string;
  users: number;
  permissions: number;
  createdDate: string;
  status: RoleStatus;
  builtIn: boolean;
}

export interface RoleFormValues {
  name: string;
  description: string;
  status: RoleStatus;
  /** On create: copy the permissions of this role */
  copyFromId?: string;
}
