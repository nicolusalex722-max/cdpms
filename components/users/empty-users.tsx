// components/users/empty-users.tsx

import { SearchX, Users } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

interface EmptyUsersProps {
  /** True when users exist but the current filters hide them all. */
  filtered?: boolean;
  onAdd?: () => void;
  onReset?: () => void;
}

export function EmptyUsers({ filtered, onAdd, onReset }: EmptyUsersProps) {
  const Icon = filtered ? SearchX : Users;

  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>{filtered ? "No users match your filters" : "No users found"}</EmptyTitle>
        <EmptyDescription>
          {filtered
            ? "Try a different search, department, role or status."
            : "Add the first account to start giving officers access."}
        </EmptyDescription>
      </EmptyHeader>

      {filtered ? (
        <Button variant="outline" onClick={onReset}>Clear filters</Button>
      ) : (
        <Button onClick={onAdd}>Add User</Button>
      )}
    </Empty>
  );
}
