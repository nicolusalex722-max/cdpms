import { Suspense } from "react";
import { ActivityDetailsPage } from "@/components/activity-details/activity-details-page";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function ActivityDetailsContent({ params }: PageProps) {
  const { id } = await params;

  return <ActivityDetailsPage activityId={id} />;
}

export default function ActivityDetails({ params }: PageProps) {
  return (
    <Suspense fallback={null}>
      <ActivityDetailsContent params={params} />
    </Suspense>
  );
}