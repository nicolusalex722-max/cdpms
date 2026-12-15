"use client";

import { useParams } from "next/navigation";
import { ActivityDetailsPage } from "@/components/activity-details/activity-details-page";

export default function ActivityDetails() {
  const params = useParams<{ id: string }>();
  return <ActivityDetailsPage activityId={params.id} />;
}
