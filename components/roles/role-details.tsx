// components/roles/role-details.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BuiltInTag, RoleStatusBadge } from "./role-status";
import type { RoleRow } from "./types";

export function RoleDetails({ role }: { role: RoleRow }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Role Details</CardTitle>
      </CardHeader>

      <CardContent>
        <dl className="space-y-3 text-sm">
          <Item label="Name">{role.name}{role.builtIn && <BuiltInTag />}</Item>
          <Item label="Description">{role.description}</Item>
          <Item label="Users">{role.users}</Item>
          <Item label="Permissions">{role.permissions}</Item>
          <Item label="Created">{role.createdDate}</Item>
          <Item label="Status"><RoleStatusBadge status={role.status} /></Item>
        </dl>
      </CardContent>
    </Card>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}
