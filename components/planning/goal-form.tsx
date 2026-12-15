// components/planning/goal-form.tsx
"use client";

import { useState, type FormEvent } from "react";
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
import type { Goal, GoalFormValues, Quarter } from "./types";

interface GoalFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pass a goal to edit it; omit to create a new one. */
  goal?: Goal | null;
  onSubmit?: (values: GoalFormValues) => void;
}

export function GoalForm({ open, onOpenChange, goal, onSubmit }: GoalFormProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{goal ? "Edit Annual Goal" : "Create Annual Goal"}</DialogTitle>
          <DialogDescription>
            Set the yearly target; it is split across the four quarters.
          </DialogDescription>
        </DialogHeader>

        {/* Dialog content unmounts on close, so this form resets itself each time. */}
        <GoalFormBody
          goal={goal}
          onCancel={() => onOpenChange(false)}
          onSubmit={(values) => {
            onSubmit?.(values);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

type Errors = Partial<Record<"title" | "annualTarget", string>>;

function GoalFormBody({
  goal,
  onCancel,
  onSubmit,
}: {
  goal?: Goal | null;
  onCancel: () => void;
  onSubmit: (values: GoalFormValues) => void;
}) {
  const [title, setTitle] = useState(goal?.title ?? "");
  const [target, setTarget] = useState(goal ? String(goal.annualTarget) : "");
  const [quarter, setQuarter] = useState<string>(String(goal?.quarter ?? 1));
  const [remarks, setRemarks] = useState(goal?.remarks ?? "");
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const next: Errors = {};
    const n = Number(target);
    if (!title.trim()) next.title = "Enter a goal title.";
    if (!Number.isInteger(n) || n <= 0) next.annualTarget = "Enter a whole number greater than 0.";
    setErrors(next);
    if (Object.keys(next).length) return;

    onSubmit({
      title: title.trim(),
      annualTarget: n,
      quarter: Number(quarter) as Quarter,
      remarks: remarks.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="goal-title">Goal Title</Label>
        <Input
          id="goal-title"
          placeholder="e.g. Kusajili vikundi vya uzalishaji mali"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "goal-title-error" : undefined}
        />
        {errors.title && <p id="goal-title-error" className="text-xs text-destructive">{errors.title}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="goal-target">Annual Target</Label>
          <Input
            id="goal-target"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="0"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            aria-invalid={!!errors.annualTarget}
            aria-describedby={errors.annualTarget ? "goal-target-error" : undefined}
          />
          {errors.annualTarget && <p id="goal-target-error" className="text-xs text-destructive">{errors.annualTarget}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="goal-quarter">Reporting Quarter</Label>
          <Select value={quarter} onValueChange={setQuarter}>
            <SelectTrigger id="goal-quarter" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["1", "2", "3", "4"].map((n) => (
                <SelectItem key={n} value={n}>Quarter {n}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="goal-remarks">Remarks</Label>
        <Textarea
          id="goal-remarks"
          placeholder="Optional remarks (Maelezo)"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{goal ? "Save changes" : "Create goal"}</Button>
      </DialogFooter>
    </form>
  );
}
