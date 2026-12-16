// components/activities/activity-form.tsx
"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { goalOptionsForCurrentUser, isDuplicate, quarterTarget } from "@/lib/cdpms/activities";
import type { Activity, ActivityFormValues } from "./types";

interface ActivityFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pass an activity to edit it; omit to start a new one. */
  activity?: Activity | null;
  /** Used to stop two reports for the same goal and quarter. */
  existing?: Activity[];
  onSave?: (values: ActivityFormValues, intent: "draft" | "submit") => void;
}

export function ActivityForm({ open, onOpenChange, activity, existing = [], onSave }: ActivityFormProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{activity ? "Edit Activity" : "New Activity"}</DialogTitle>
          <DialogDescription>
            Report what was done toward a goal this quarter. Save a draft any time; submit when it is ready for review.
          </DialogDescription>
        </DialogHeader>

        {/* Dialog content unmounts on close, so the form resets each time */}
        <ActivityFormBody
          activity={activity}
          existing={existing}
          onCancel={() => onOpenChange(false)}
          onSave={(v, intent) => {
            onSave?.(v, intent);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

type Errors = Partial<Record<"goal" | "quantity" | "description" | "achievements", string>>;

function ActivityFormBody({
  activity,
  existing,
  onCancel,
  onSave,
}: {
  activity?: Activity | null;
  existing: Activity[];
  onCancel: () => void;
  onSave: (v: ActivityFormValues, intent: "draft" | "submit") => void;
}) {
  const [goalId, setGoalId] = useState(activity?.goalId ?? "");
  const [quarter, setQuarter] = useState(String(activity?.quarter ?? 2));
  const [quantity, setQuantity] = useState(activity ? String(activity.quantity) : "");
  const [description, setDescription] = useState(activity?.description ?? "");
  const [achievements, setAchievements] = useState(activity?.achievements ?? "");
  const [challenges, setChallenges] = useState(activity?.challenges ?? "");
  const [remarks, setRemarks] = useState(activity?.remarks ?? "");
  const [errors, setErrors] = useState<Errors>({});

  const options = goalOptionsForCurrentUser(activity?.goalId);
  const target = goalId ? quarterTarget(goalId, Number(quarter)) : null;

  function save(intent: "draft" | "submit") {
    const err: Errors = {};
    const q = Number(quarter) as ActivityFormValues["quarter"];
    const n = Number(quantity);

    if (!goalId) err.goal = "Select a goal.";
    else if (isDuplicate(existing, goalId, q, activity?.id))
      err.goal = `A report for this goal in Quarter ${q} already exists.`;

    // A draft only needs to know what it is about; a submission must be complete
    if (intent === "submit") {
      if (!Number.isInteger(n) || n < 0) err.quantity = "Enter a whole number, 0 or more.";
      if (description.trim().length < 10) err.description = "Describe the activity (at least 10 characters).";
      if (!achievements.trim()) err.achievements = "List what was achieved before submitting.";
    }

    setErrors(err);
    if (Object.keys(err).length) return;

    onSave(
      {
        goalId,
        quarter: q,
        quantity: Number.isInteger(n) && n >= 0 ? n : 0,
        description: description.trim(),
        achievements: achievements.trim(),
        challenges: challenges.trim(),
        remarks: remarks.trim(),
      },
      intent,
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <Field id="act-goal" label="Goal" error={errors.goal} hint="Only goals assigned to you are listed.">
          <Select value={goalId} onValueChange={setGoalId}>
            <SelectTrigger id="act-goal" className="w-full" aria-invalid={!!errors.goal}>
              <SelectValue placeholder="Select goal" />
            </SelectTrigger>
            <SelectContent>
              {options.map((g) => <SelectItem key={g.id} value={g.id}>{g.title}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>

        <Field id="act-quarter" label="Quarter">
          <Select value={quarter} onValueChange={setQuarter}>
            <SelectTrigger id="act-quarter" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              {["1", "2", "3", "4"].map((n) => <SelectItem key={n} value={n}>Quarter {n}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field
        id="act-quantity"
        label="Quantity Achieved"
        error={errors.quantity}
        hint={target !== null ? `Quarter ${quarter} target for this goal: ${target}.` : "Choose a goal to see its quarter target."}
      >
        <Input id="act-quantity" type="number" inputMode="numeric" min={0} placeholder="0" value={quantity} onChange={(e) => setQuantity(e.target.value)} aria-invalid={!!errors.quantity} />
      </Field>

      <Field id="act-description" label="Description" error={errors.description}>
        <Textarea id="act-description" placeholder="Describe the activity" value={description} onChange={(e) => setDescription(e.target.value)} aria-invalid={!!errors.description} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="act-achievements" label="Achievements" error={errors.achievements}>
          <Textarea id="act-achievements" placeholder="What was achieved" value={achievements} onChange={(e) => setAchievements(e.target.value)} aria-invalid={!!errors.achievements} />
        </Field>
        <Field id="act-challenges" label="Challenges">
          <Textarea id="act-challenges" placeholder="What got in the way" value={challenges} onChange={(e) => setChallenges(e.target.value)} />
        </Field>
      </div>

      <Field id="act-remarks" label="Remarks (Maelezo)">
        <Textarea id="act-remarks" placeholder="Anything the reviewer should know" value={remarks} onChange={(e) => setRemarks(e.target.value)} />
      </Field>

      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button variant="secondary" onClick={() => save("draft")}>Save Draft</Button>
        <Button onClick={() => save("submit")}>Submit</Button>
      </DialogFooter>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p className="text-xs text-destructive">{error}</p>
      ) : (
        hint && <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}
