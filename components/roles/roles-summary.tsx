// components/roles/roles-summary.tsx

import { Shield, Key, Users, Layers } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeRoles } from "@/lib/cdpms/roles";
import type { Role, RoleRow } from "./types";

export function RolesSummary({ roles, rows }: { roles: Role[]; rows: RoleRow[] }) {
  const s = summarizeRoles(roles, rows);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total Roles" value={String(s.roles)} description="Built-in and custom" icon={Shield} tone="primary" />
      <StatCard title="Permissions" value={String(s.available)} description="Available across all modules" icon={Key} tone="info" />
      <StatCard title="Assigned Users" value={String(s.assigned)} description="Accounts with a role" icon={Users} tone="success" />
      <StatCard title="Custom Roles" value={String(s.custom)} description="Created by administrators" icon={Layers} tone="gold" />
    </div>
  );
}
