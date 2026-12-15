// components/activity-details/activity-actions.tsx

import Link from "next/link";
import { ClipboardCheck, FileText, Pencil, Send, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { canReview, isEditable } from "@/lib/cdpms/activities";
import type { Activity } from "@/components/activities/types";

interface ActivityActionsProps {
  activity: Activity;
  onEdit: () => void;
  onSubmit: () => void;
  onReview: () => void;
  onUpload: () => void;
}

/** Workflow actions only. Print and export live in the page header. */
export function ActivityActions({ activity: a, onEdit, onSubmit, onReview, onUpload }: ActivityActionsProps) {
  const editable = isEditable(a.status);
  const reviewable = canReview(a);

  return (
    <Card className="print:hidden">
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        {editable && (
          <>
            <Button className="w-full justify-start" onClick={onSubmit}>
              <Send className="mr-2 h-4 w-4" /> {a.status === "Returned" ? "Resubmit for Review" : "Submit for Review"}
            </Button>
            <Button className="w-full justify-start" variant="outline" onClick={onEdit}>
              <Pencil className="mr-2 h-4 w-4" /> Edit Activity
            </Button>
            <Button className="w-full justify-start" variant="outline" onClick={onUpload}>
              <Upload className="mr-2 h-4 w-4" /> Upload Evidence
            </Button>
          </>
        )}

        {reviewable && (
          <Button className="w-full justify-start" onClick={onReview}>
            <ClipboardCheck className="mr-2 h-4 w-4" /> Review Activity
          </Button>
        )}

        <Button className="w-full justify-start" variant="outline" asChild>
          <Link href="/reports"><FileText className="mr-2 h-4 w-4" /> View Report</Link>
        </Button>

        {!editable && (
          <p className="pt-1 text-xs text-muted-foreground">
            Editing is locked because this report has been submitted for review or already decided.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
