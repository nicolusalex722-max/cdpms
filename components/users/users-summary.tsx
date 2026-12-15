// components/users/users-summary.tsx

import { Users, UserCheck, Building2, Shield } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeUsers } from "@/lib/cdpms/users";
import type { UserRow } from "./types";

export function UsersSummary({ users }: { users: UserRow[] }) {
  const s = summarizeUsers(users);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total Users" value={String(s.total)} description="Registered accounts" icon={Users} tone="primary" />
      <StatCard title="Active Users" value={String(s.active)} description={`${s.activeShare}% can sign in`} icon={UserCheck} tone="success" />
      <StatCard title="Departments" value={String(s.departments)} description="Organisational units" icon={Building2} tone="info" />
      <StatCard title="Administrators" value={String(s.admins)} description="Full system access" icon={Shield} tone="gold" />
    </div>
  );
}
