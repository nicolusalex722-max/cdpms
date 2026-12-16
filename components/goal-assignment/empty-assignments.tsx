// components/goal-assignment/empty-assignments.tsx

import { SearchX, UserRoundCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

interface EmptyAssignmentsProps {
  /** True when assignments exist but the current filters hide them all. */
  filtered?: boolean;
  onCreate?: () => void;
  onReset?: () => void;
}

export function EmptyAssignments({ filtered, onCreate, onReset }: EmptyAssignmentsProps) {
  const Icon = filtered ? SearchX : UserRoundCheck;

  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>{filtered ? "No assignments match your filters" : "No assignments found"}</EmptyTitle>
        <EmptyDescription>
          {filtered
            ? "Try a different search, status, priority or department."
            : "Assign a planning goal to an officer to start tracking their work."}
        </EmptyDescription>
      </EmptyHeader>

      {filtered ? (
        <Button variant="outline" onClick={onReset}>Clear filters</Button>
      ) : onCreate ? (
        <Button onClick={onCreate}>Assign Goal</Button>
      ) : null}
    </Empty>
  );
}
