// components/planning/empty-goals.tsx

import { SearchX, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

interface EmptyGoalsProps {
  /** True when goals exist but the current filters hide them all. */
  filtered?: boolean;
  onCreate?: () => void;
  onReset?: () => void;
}

export function EmptyGoals({ filtered, onCreate, onReset }: EmptyGoalsProps) {
  const Icon = filtered ? SearchX : Target;

  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>{filtered ? "No goals match your filters" : "No goals found"}</EmptyTitle>
        <EmptyDescription>
          {filtered
            ? "Try a different search, status, year or quarter."
            : "Create your first annual goal to start tracking quarterly performance."}
        </EmptyDescription>
      </EmptyHeader>

      {filtered ? (
        <Button variant="outline" onClick={onReset}>Clear filters</Button>
      ) : (
        <Button onClick={onCreate}>Create Goal</Button>
      )}
    </Empty>
  );
}
