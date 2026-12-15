// components/approvals/approval-dialog.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { quarterTarget } from "@/lib/cdpms/activities";
import { percent } from "@/lib/cdpms/report";
import type { Activity, ReviewDecision } from "@/components/activities/types";

interface ApprovalDialogProps {
  /** The activity under review; the dialog is open while this is set. */
  activity: Activity | null;
  onOpenChange: (open: boolean) => void;
  onDecide: (activity: Activity, decision: ReviewDecision, comment: string) => void;
}

export function ApprovalDialog({ activity, onOpenChange, onDecide }: ApprovalDialogProps) {
  return (
    <Dialog open={!!activity} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {activity && (
          <>
            <DialogHeader>
              <DialogTitle>Review Activity</DialogTitle>
              <DialogDescription>
                {activity.goal}, Quarter {activity.quarter}, submitted by {activity.author}.
              </DialogDescription>
            </DialogHeader>

            <ReviewBody
              activity={activity}
              onCancel={() => onOpenChange(false)}
              onDecide={(d, c) => onDecide(activity, d, c)}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ReviewBody({
  activity: a,
  onCancel,
  onDecide,
}: {
  activity: Activity;
  onCancel: () => void;
  onDecide: (decision: ReviewDecision, comment: string) => void;
}) {
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const target = quarterTarget(a.goalId, a.quarter);

  function decide(decision: ReviewDecision) {
    // Approving needs no explanation; returning or rejecting does
    if (decision !== "Approved" && comment.trim().length < 5) {
      setError(
        decision === "Returned"
          ? "Say what needs to change so the officer can fix it."
          : "Explain why this report is rejected.",
      );
      return;
    }
    onDecide(decision, comment.trim());
  }

  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-2 gap-3 rounded-lg border bg-muted/40 p-3 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">Result</dt>
          <dd className="font-semibold tabular-nums">
            {a.quantity} of {target} ({percent(a.quantity, target)}%)
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Evidence</dt>
          <dd className="font-semibold">{a.files.length} {a.files.length === 1 ? "file" : "files"}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs text-muted-foreground">Achievements</dt>
          <dd>{a.achievements || "-"}</dd>
        </div>
      </dl>

      {a.files.length === 0 && (
        <p role="note" className="rounded-md border border-warning/50 bg-gold/25 px-3 py-2 text-xs text-warning-ink">
          No evidence is attached. Consider returning this report.
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="approval-comment">Comments</Label>
        <Textarea
          id="approval-comment"
          placeholder="Required when returning or rejecting"
          value={comment}
          onChange={(e) => {
            setComment(e.target.value);
            setError("");
          }}
          aria-invalid={!!error}
        />
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => decide("Rejected")}>
          Reject
        </Button>
        <Button variant="secondary" onClick={() => decide("Returned")}>Return</Button>
        <Button onClick={() => decide("Approved")}>Approve</Button>
      </DialogFooter>
    </div>
  );
}
