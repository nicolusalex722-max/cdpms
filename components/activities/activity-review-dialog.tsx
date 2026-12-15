// components/activities/activity-review-dialog.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { quarterTarget } from "@/lib/cdpms/activities";
import type { Activity, ReviewDecision } from "./types";

const OPTIONS: { value: ReviewDecision; label: string; hint: string }[] = [
  { value: "Approved", label: "Approve", hint: "The result counts toward the quarter and annual figures." },
  { value: "Returned", label: "Return for changes", hint: "The officer can fix it and submit again." },
  { value: "Rejected", label: "Reject", hint: "Final. The officer must file a new report for this quarter." },
];

interface ActivityReviewDialogProps {
  activity: Activity | null;
  onOpenChange: (open: boolean) => void;
  onReview: (activity: Activity, decision: ReviewDecision, comment: string) => void;
}

export function ActivityReviewDialog({ activity, onOpenChange, onReview }: ActivityReviewDialogProps) {
  return (
    <Dialog open={!!activity} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {activity && (
          <>
            <DialogHeader>
              <DialogTitle>Review activity</DialogTitle>
              <DialogDescription>
                {activity.goal}, Quarter {activity.quarter}: {activity.quantity} of {quarterTarget(activity.goalId, activity.quarter)} reported by {activity.author}.
              </DialogDescription>
            </DialogHeader>

            <ReviewBody
              onCancel={() => onOpenChange(false)}
              onSubmit={(d, c) => onReview(activity, d, c)}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ReviewBody({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (decision: ReviewDecision, comment: string) => void;
}) {
  const [decision, setDecision] = useState<ReviewDecision>("Approved");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  function submit() {
    if (decision !== "Approved" && comment.trim().length < 5) {
      setError("Explain your decision so the officer knows what to do.");
      return;
    }
    onSubmit(decision, comment.trim());
  }

  return (
    <div className="space-y-4">
      <RadioGroup value={decision} onValueChange={(v) => { setDecision(v as ReviewDecision); setError(""); }} className="gap-2">
        {OPTIONS.map((o) => (
          <Label
            key={o.value}
            htmlFor={`rev-${o.value}`}
            className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 font-normal transition-colors has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5"
          >
            <RadioGroupItem value={o.value} id={`rev-${o.value}`} className="mt-0.5" />
            <span>
              <span className="block text-sm font-medium">{o.label}</span>
              <span className="block text-xs text-muted-foreground">{o.hint}</span>
            </span>
          </Label>
        ))}
      </RadioGroup>

      <div className="space-y-2">
        <Label htmlFor="rev-comment">Comment{decision === "Approved" ? " (optional)" : ""}</Label>
        <Textarea id="rev-comment" value={comment} onChange={(e) => setComment(e.target.value)} aria-invalid={!!error} />
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button variant={decision === "Rejected" ? "destructive" : "default"} onClick={submit}>
          {decision === "Approved" ? "Approve" : decision === "Returned" ? "Return" : "Reject"}
        </Button>
      </DialogFooter>
    </div>
  );
}
