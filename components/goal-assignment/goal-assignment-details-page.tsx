// components/goal-assignment/goal-assignment-details-page.tsx
//
// Route-level container for a single assignment (mirrors ActivityDetailsPage
// and GoalDetailsPage): receives the assignment id, looks it up, handles the
// missing-assignment case, resolves related activities, and renders the
// presentation-only GoalAssignmentDetails.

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
import { activityRows } from "@/lib/cdpms/activities";
import { getAssignment } from "./data";
import { GoalAssignmentDetails } from "./goal-assignment-details";

export function GoalAssignmentDetailsPage({ assignmentId }: { assignmentId: string }) {
  // TODO: load the assignment (and its activities) from your API
  const assignment = getAssignment(assignmentId);

  if (!assignment) {
    return (
      <Empty className="border bg-card">
        <EmptyHeader>
          <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
            <FileQuestion className="h-6 w-6" />
          </EmptyMedia>
          <EmptyTitle>Assignment not found</EmptyTitle>
          <EmptyDescription>It may have been removed, or the link is wrong.</EmptyDescription>
        </EmptyHeader>
        <Button asChild>
          <Link href="/assignments">Back to Goal Assignments</Link>
        </Button>
      </Empty>
    );
  }

  // Activities link to assignments (Goal -> GoalAssignment -> Activities);
  // fall back to the goal for activities recorded before assignments existed.
  const relatedActivities = activityRows.filter((a) =>
    a.assignmentId ? a.assignmentId === assignment.id : a.goalId === assignment.goalId,
  );

  return (
    <div className="space-y-6">
      <Button variant="ghost" asChild className="-ml-3 w-fit">
        <Link href="/assignments">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Goal Assignments
        </Link>
      </Button>

      <GoalAssignmentDetails assignment={assignment} relatedActivities={relatedActivities} />
    </div>
  );
}
