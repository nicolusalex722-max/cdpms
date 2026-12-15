// components/approvals/approval-details.tsx

import { ClipboardCheck, FileText } from "lucide-react";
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
import { quarterTarget } from "@/lib/cdpms/activities";
import { deriveApprovals } from "@/lib/cdpms/approvals";
import { TONE_TEXT, percent, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";
import { ApprovalHistory } from "./approval-history";
import { ApprovalStatusBadge } from "./approval-status";
import type { Activity } from "@/components/activities/types";

export function ApprovalDetails({ activity: a }: { activity: Activity }) {
  const target = quarterTarget(a.goalId, a.quarter);
  const rate = percent(a.quantity, target);
  const status = deriveApprovals([a])[0]?.status ?? "Pending";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Approval Details</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5 text-sm">
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <Item label="Activity">{a.goal}</Item>
          <Item label="Officer">{a.author}</Item>
          <Item label="Quarter">Q{a.quarter}</Item>
          <Item label="Status"><ApprovalStatusBadge status={status} /></Item>
        </dl>

        <div className="rounded-lg border p-4">
          <div className="flex items-baseline justify-between">
            <p className="text-xs text-muted-foreground">Reported against quarter target</p>
            <p className={cn("text-lg font-bold tabular-nums", TONE_TEXT[toneOf(rate)])}>
              {a.quantity} <span className="text-sm font-normal text-muted-foreground">of {target} ({rate}%)</span>
            </p>
          </div>
          <Meter value={rate} className="mt-2" />
        </div>

        <Section title="Achievements">{a.achievements}</Section>
        <Section title="Challenges">{a.challenges}</Section>

        <section>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Evidence ({a.files.length})
          </h4>
          {a.files.length === 0 ? (
            <p className="mt-1 text-muted-foreground">No files attached.</p>
          ) : (
            <ul className="mt-1 space-y-1">
              {a.files.map((f) => (
                <li key={f.id} className="flex items-center gap-2">
                  <FileText aria-hidden className="h-4 w-4 text-primary" />
                  <span className="truncate">{f.name}</span>
                  <span className="text-xs text-muted-foreground">{f.size}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <Section title="Reviewer comments">{a.reviewerComment ?? ""}</Section>
      </CardContent>
    </Card>
  );
}

interface ApprovalDetailsDialogProps {
  activity: Activity | null;
  onOpenChange: (open: boolean) => void;
  canReview: boolean;
  onReview: (a: Activity) => void;
}

export function ApprovalDetailsDialog({ activity: a, onOpenChange, canReview, onReview }: ApprovalDetailsDialogProps) {
  return (
    <Dialog open={!!a} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        {a && (
          <>
            <DialogHeader>
              <DialogTitle>{a.goal}</DialogTitle>
              <DialogDescription>Submitted by {a.author} for Quarter {a.quarter}.</DialogDescription>
            </DialogHeader>

            <ApprovalDetails activity={a} />
            <ApprovalHistory entries={a.timeline} />

            {canReview && (
              <div className="flex justify-end">
                <Button onClick={() => onReview(a)}>
                  <ClipboardCheck className="mr-2 h-4 w-4" /> Review
                </Button>
              </div>
            )}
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
