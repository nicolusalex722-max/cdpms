import { Suspense } from "react";
import { GoalDetailsPage } from "@/components/planning/goal-details-page";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function GoalDetailsContent({ params }: PageProps) {
  const { id } = await params;

  return <GoalDetailsPage goalId={id} />;
}

export default function GoalDetails({ params }: PageProps) {
  return (
    <Suspense fallback={null}>
      <GoalDetailsContent params={params} />
    </Suspense>
  );
}
