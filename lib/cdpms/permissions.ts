// lib/cdpms/permissions.ts

export interface PermissionModule {
  id: string;
  label: string;
  actions: string[];
}

/** Every module and what a role can be allowed to do in it. */
export const PERMISSION_MODULES: PermissionModule[] = [
  { id: "dashboard", label: "Dashboard", actions: ["View"] },
  { id: "planning", label: "Planning", actions: ["View", "Create", "Update", "Delete"] },
  { id: "assignments", label: "Goal Assignment", actions: ["View", "Create", "Update", "Reassign", "Delete"] },
  { id: "activities", label: "Activities", actions: ["View", "Create", "Edit", "Submit", "Delete"] },
  { id: "approvals", label: "Approvals", actions: ["View", "Approve", "Reject", "Return"] },
  { id: "evidence", label: "Evidence", actions: ["View", "Upload", "Delete"] },
  { id: "performance", label: "Performance", actions: ["View"] },
  { id: "reports", label: "Reports", actions: ["View", "Generate", "Export", "Delete"] },
  { id: "notifications", label: "Notifications", actions: ["View", "Send"] },
  { id: "users", label: "Users", actions: ["View", "Create", "Update", "Delete", "Reset Password"] },
  { id: "roles", label: "Roles & Permissions", actions: ["View", "Create", "Update", "Delete"] },
  { id: "settings", label: "Settings", actions: ["View", "Update"] },
];

/** e.g. "activities.submit". Use this key everywhere a permission is stored or checked. */
export const permKey = (moduleId: string, action: string) =>
  `${moduleId}.${action.toLowerCase().replace(/\s+/g, "-")}`;

export const ALL_PERMISSIONS = PERMISSION_MODULES.flatMap((m) => m.actions.map((a) => permKey(m.id, a)));

const VIEW = "View";

const moduleKeys = (m: PermissionModule) => m.actions.map((a) => permKey(m.id, a));

/**
 * Toggle one permission. Two rules keep roles sensible:
 * anything other than View needs View, and removing View removes the rest.
 */
export function togglePermission(current: string[], m: PermissionModule, action: string): string[] {
  const key = permKey(m.id, action);
  const next = new Set(current);

  if (next.has(key)) {
    if (action === VIEW) moduleKeys(m).forEach((k) => next.delete(k));
    else next.delete(key);
  } else {
    next.add(key);
    if (action !== VIEW) next.add(permKey(m.id, VIEW));
  }
  return [...next];
}

export function setModulePermissions(current: string[], m: PermissionModule, on: boolean): string[] {
  const next = new Set(current);
  moduleKeys(m).forEach((k) => (on ? next.add(k) : next.delete(k)));
  return [...next];
}

/** Build a permission list from { moduleId: [actions] }. View is added automatically. */
export function grant(spec: Record<string, string[]>): string[] {
  const keys = new Set<string>();
  for (const [moduleId, actions] of Object.entries(spec)) {
    keys.add(permKey(moduleId, VIEW));
    actions.forEach((a) => keys.add(permKey(moduleId, a)));
  }
  return [...keys];
}

export const hasPermission = (permissions: string[], moduleId: string, action: string) =>
  permissions.includes(permKey(moduleId, action));

export const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((k) => b.includes(k));
