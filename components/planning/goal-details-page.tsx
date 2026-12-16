// components/planning/goal-details-page.tsx
//
// Route-level container for a single goal (mirrors ActivityDetailsPage in
// the Activities module): receives the goal id, looks the goal up, handles
// the missing-goal case, and renders the presentation-only GoalDetails.

import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { getGoal } from "./data";
import { GoalDetails } from "./goal-details";

export function GoalDetailsPage({ goalId }: { goalId: string }) {
  // TODO: load the goal from your API
  const goal = getGoal(goalId);

  if (!goal) {
    return (
      <Empty className="border bg-card">
        <EmptyHeader>
          <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
            <FileQuestion className="h-6 w-6" />
          </EmptyMedia>
          <EmptyTitle>Goal not found</EmptyTitle>
          <EmptyDescription>It may have been deleted, or the link is wrong.</EmptyDescription>
        </EmptyHeader>
        <Button asChild>
          <Link href="/goals">Back to Goals</Link>
        </Button>
      </Empty>
    );
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" asChild className="-ml-3 w-fit">
        <Link href="/goals">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Goals
        </Link>
      </Button>

      <GoalDetails goal={goal} />
    </div>
  );
}
