// components/activity-details/activity-header.tsx

import Link from "next/link";
import { ArrowLeft, FileDown, Printer } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { ActivityStatus } from "@/components/activities/activity-status";
import type { Activity } from "@/components/activities/types";

interface ActivityHeaderProps {
  activity: Activity;
  onPrint: () => void;
  onExport: () => void;
}

export function ActivityHeader({ activity: a, onPrint, onExport }: ActivityHeaderProps) {
  return (
    <PageHeader
      title={a.goal}
      description={`Quarter ${a.quarter}, reported by ${a.author}`}
      actions={
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <ActivityStatus status={a.status} />
          <Button variant="outline" size="sm" asChild>
            <Link href="/activities"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Link>
          </Button>
          <Button variant="outline" size="sm" onClick={onPrint}>
            <Printer className="mr-2 h-4 w-4" /> Print
          </Button>
          <Button size="sm" onClick={onExport}>
            <FileDown className="mr-2 h-4 w-4" /> Export PDF
          </Button>
        </div>
      }
    />
  );
}
