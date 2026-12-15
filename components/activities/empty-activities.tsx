// components/activities/empty-activities.tsx

import { ClipboardList, SearchX } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

interface EmptyActivitiesProps {
  /** True when activities exist but the current filters hide them all. */
  filtered?: boolean;
  onStart?: () => void;
  onReset?: () => void;
}

export function EmptyActivities({ filtered, onStart, onReset }: EmptyActivitiesProps) {
  const Icon = filtered ? SearchX : ClipboardList;

  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>{filtered ? "No activities match your filters" : "No activities found"}</EmptyTitle>
        <EmptyDescription>
          {filtered
            ? "Try a different search, status or quarter."
            : "Start your first activity report to record this quarter's results."}
        </EmptyDescription>
      </EmptyHeader>

      {filtered ? (
        <Button variant="outline" onClick={onReset}>Clear filters</Button>
      ) : (
        <Button onClick={onStart}>Start Activity</Button>
      )}
    </Empty>
  );
}
