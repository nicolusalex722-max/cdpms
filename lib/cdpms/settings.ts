// lib/cdpms/settings.ts

import { currentUser } from "./user";
import { userRows } from "./users";

/** The signed-in user's record: one source for Profile and Account. */
export const getProfile = () =>
  userRows.find((u) => u.employeeId === currentUser.employeeId) ?? userRows[0];

export const isAdmin = () => getProfile().role === "Administrator";

export const organization = [
  { label: "Organization Name", value: "Community Development Office" },
  { label: "Region", value: "Mbeya" },
  { label: "District", value: "Mbeya City" },
  { label: "Department", value: "Community Development" },
  { label: "Financial Year", value: "2025/2026" },
  { label: "Reporting Period", value: "Quarterly" },
  { label: "Supervisor", value: "District Executive Director" },
  { label: "Office Address", value: "Halmashauri ya Jiji la Mbeya" },
];

/** Sample values: read these from your health/monitoring endpoint. */
export const systemInfo = {
  version: "1.0.0",
  database: "Connected" as "Connected" | "Unavailable",
  storageUsed: 42,
  lastBackup: "Today, 02:00",
  timezone: "Africa/Dar_es_Salaam",
  currency: "TZS",
};

export const aboutInfo = {
  application: "Community Development Performance Management System",
  version: systemInfo.version,
  developer: "CDPMS Team",
  license: "MIT",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "PostgreSQL"],
  links: [
    { label: "Documentation", href: "/docs" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Support", href: "mailto:support@example.go.tz" },
  ],
};

/** 0–4. Rewards length, mixed case, digits and symbols. */
export function passwordStrength(p: string) {
  if (!p) return 0;
  let s = 0;
  if (p.length >= 8) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 14) s++;
  return s;
}
