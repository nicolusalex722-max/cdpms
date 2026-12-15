// components/activities/activity-details.tsx

import { ClipboardCheck, Pencil, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Meter } from "@/components/dashboard/meter";
import { canReview, goalOf, isEditable, quarterTarget } from "@/lib/cdpms/activities";
import { TONE_TEXT, percent, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";
import { ActivityAttachments } from "./activity-attachments";
import { ActivityStatus } from "./activity-status";
import { ActivityTimeline } from "./activity-timeline";
import type { Activity, AttachmentFile } from "./types";

export function ActivityDetails({ activity: a }: { activity: Activity }) {
  const goal = goalOf(a.goalId);
  const target = quarterTarget(a.goalId, a.quarter);
  const rate = percent(a.quantity, target);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Activity Details</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5 text-sm">
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <Item label="Goal">{a.goal}</Item>
          <Item label="Quarter">Q{a.quarter}</Item>
          <Item label="Annual Target">{goal?.annualTarget ?? "-"}</Item>
          <Item label="Annual Progress">{goal ? `${goal.progress}%` : "-"}</Item>
          <Item label="Status"><ActivityStatus status={a.status} /></Item>
          <Item label="Reported by">{a.author}</Item>
        </dl>

        <div className="rounded-lg border p-4">
          <div className="flex items-baseline justify-between">
            <p className="text-xs text-muted-foreground">Achieved this quarter</p>
            <p className={cn("text-lg font-bold tabular-nums", TONE_TEXT[toneOf(rate)])}>
              {a.quantity} <span className="text-sm font-normal text-muted-foreground">of {target} ({rate}%)</span>
            </p>
          </div>
          <Meter value={rate} className="mt-2" />
        </div>

        {a.reviewerComment && (
          <div
            role="note"
            className={cn(
              "rounded-lg border px-4 py-3",
              a.status === "Rejected" ? "border-destructive/30 bg-destructive/10" : "border-info/30 bg-info/10",
            )}
          >
            <p className="text-xs font-semibold">Reviewer feedback</p>
            <p className="mt-1">{a.reviewerComment}</p>
          </div>
        )}

        <Section title="Description">{a.description}</Section>
        <Section title="Achievements">{a.achievements}</Section>
        <Section title="Challenges">{a.challenges}</Section>
        <Section title="Remarks">{a.remarks}</Section>
      </CardContent>
    </Card>
  );
}

interface ActivityDetailsDialogProps {
  activity: Activity | null;
  onOpenChange: (open: boolean) => void;
  onEdit: (a: Activity) => void;
  onSubmit: (a: Activity) => void;
  onReview: (a: Activity) => void;
  onAddFiles: (a: Activity, files: AttachmentFile[]) => void;
  onRemoveFile: (a: Activity, file: AttachmentFile) => void;
  onFileError: (message: string) => void;
}

export function ActivityDetailsDialog({
  activity: a,
  onOpenChange,
  onEdit,
  onSubmit,
  onReview,
  onAddFiles,
  onRemoveFile,
  onFileError,
}: ActivityDetailsDialogProps) {
  return (
    <Dialog open={!!a} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-4xl">
        {a && (
          <>
            <DialogHeader>
              <DialogTitle>{a.goal}</DialogTitle>
              <DialogDescription>Quarter {a.quarter} activity report, updated {a.updatedAt}.</DialogDescription>
            </DialogHeader>

            <ActivityDetails activity={a} />

            <div className="grid gap-6 lg:grid-cols-2">
              <ActivityTimeline entries={a.timeline} />
              <ActivityAttachments
                files={a.files}
                editable={isEditable(a.status)}
                onAdd={(files) => onAddFiles(a, files)}
                onRemove={(file) => onRemoveFile(a, file)}
                onReject={onFileError}
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              {isEditable(a.status) && (
                <>
                  <Button variant="outline" onClick={() => onEdit(a)}>
                    <Pencil className="mr-2 h-4 w-4" /> Edit
                  </Button>
                  <Button onClick={() => onSubmit(a)}>
                    <Send className="mr-2 h-4 w-4" /> Submit
                  </Button>
                </>
              )}
              {canReview(a) && (
                <Button onClick={() => onReview(a)}>
                  <ClipboardCheck className="mr-2 h-4 w-4" /> Review
                </Button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{children}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: string }) {
  return (
    <section>
      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</h4>
      <p className="mt-1 whitespace-pre-line">{children.trim() || "-"}</p>
    </section>
  );
}
