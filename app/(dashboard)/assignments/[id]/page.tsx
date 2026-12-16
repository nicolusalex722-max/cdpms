import { Suspense } from "react";
import { GoalAssignmentDetailsPage } from "@/components/goal-assignment/goal-assignment-details-page";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function AssignmentDetailsContent({ params }: PageProps) {
  const { id } = await params;

  return <GoalAssignmentDetailsPage assignmentId={id} />;
}

export default function AssignmentDetails({ params }: PageProps) {
  return (
    <Suspense fallback={null}>
      <AssignmentDetailsContent params={params} />
    </Suspense>
  );
}
