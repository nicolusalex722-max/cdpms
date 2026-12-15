// components/roles/empty-roles.tsx

import { Shield } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

export function EmptyRoles({ onCreate }: { onCreate?: () => void }) {
  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Shield className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>No roles found</EmptyTitle>
        <EmptyDescription>Create your first role to manage user permissions.</EmptyDescription>
      </EmptyHeader>
      <Button onClick={onCreate}>Create Role</Button>
    </Empty>
  );
}
