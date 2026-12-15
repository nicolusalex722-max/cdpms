import { ActivityDetailsPage } from "@/components/activity-details/activity-details-page";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ActivityDetails({ params }: PageProps) {
  const { id } = await params;

  return <ActivityDetailsPage activityId={id} />;
}