// components/goal-assignment/goal-assignment-form.tsx
"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { fullName } from "@/lib/cdpms/users";
import { assignableGoals, assignableOfficers, goalById, hasDuplicateAssignment } from "./data";
import {
  ASSIGNMENT_PRIORITIES,
  type AssignmentPriority,
  type GoalAssignment,
  type GoalAssignmentFormValues,
} from "./types";

export type GoalAssignmentFormMode = "create" | "edit" | "reassign";

interface GoalAssignmentFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: GoalAssignmentFormMode;
  /** Pass an assignment to edit/reassign it; omit to create a new one. */
  assignment?: GoalAssignment | null;
  /** All assignments, used to stop the same goal being given to the same officer twice. */
  existing?: GoalAssignment[];
  onSubmit?: (values: GoalAssignmentFormValues) => void;
}

const TITLES: Record<GoalAssignmentFormMode, string> = {
  create: "Assign Goal",
  edit: "Edit Goal Assignment",
  reassign: "Reassign Officer",
};

export function GoalAssignmentForm({
  open,
  onOpenChange,
  mode = "create",
  assignment,
  existing = [],
  onSubmit,
}: GoalAssignmentFormProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{TITLES[mode]}</DialogTitle>
          <DialogDescription>
            {mode === "reassign"
              ? "Choose a new officer for this goal. The assignment history keeps the full trail."
              : "Assign a planning goal to an officer with a target and deadline."}
          </DialogDescription>
        </DialogHeader>

        {/* Dialog content unmounts on close, so this form resets itself each time. */}
        <GoalAssignmentFormBody
          mode={mode}
          assignment={assignment}
          existing={existing}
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

type Errors = Partial<Record<"goalId" | "officerId" | "target" | "startDate" | "deadline", string>>;

function GoalAssignmentFormBody({
  mode,
  assignment,
  existing,
  onCancel,
  onSubmit,
}: {
  mode: GoalAssignmentFormMode;
  assignment?: GoalAssignment | null;
  existing: GoalAssignment[];
  onCancel: () => void;
  onSubmit: (values: GoalAssignmentFormValues) => void;
}) {
  const reassignOnly = mode === "reassign";
  const [goalId, setGoalId] = useState(assignment?.goalId ?? "");
  const [officerId, setOfficerId] = useState(assignment?.officerId ?? "");
  const [target, setTarget] = useState(assignment ? String(assignment.target) : "");
  const [startDate, setStartDate] = useState(assignment?.startDate ?? "");
  const [deadline, setDeadline] = useState(assignment?.deadline ?? "");
  const [priority, setPriority] = useState<string>(assignment?.priority ?? "Medium");
  const [notes, setNotes] = useState(assignment?.notes ?? "");
  const [errors, setErrors] = useState<Errors>({});

  function handleGoalChange(next: string) {
    setGoalId(next);
    const goal = goalById(next);
    if (goal && !reassignOnly) setTarget(String(goal.annualTarget));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const next: Errors = {};
    const n = Number(target);
    if (!goalId) next.goalId = "Select a goal.";
    if (!officerId) next.officerId = "Select an officer.";
    else if (reassignOnly && officerId === assignment?.officerId) next.officerId = "Choose a different officer.";
    else if (goalId && hasDuplicateAssignment(existing, goalId, officerId, assignment?.id))
      next.officerId = "This officer is already assigned this goal.";
    if (!Number.isInteger(n) || n <= 0) next.target = "Enter a whole number greater than 0.";
    if (!startDate) next.startDate = "Enter a start date.";
    if (!deadline) next.deadline = "Enter a deadline.";
    else if (startDate && deadline < startDate) next.deadline = "Deadline must be on or after the start date.";
    setErrors(next);
    if (Object.keys(next).length) return;

    onSubmit({
      goalId,
      officerId,
      target: n,
      startDate,
      deadline,
      priority: priority as AssignmentPriority,
      notes: notes.trim() || undefined,
    });
  }

  const fieldError = (id: keyof Errors) =>
    errors[id] ? <p id={`assignment-${id}-error`} className="text-xs text-destructive">{errors[id]}</p> : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="assignment-goal">Goal</Label>
        <Select value={goalId} onValueChange={handleGoalChange} disabled={reassignOnly}>
          <SelectTrigger id="assignment-goal" className="w-full" aria-invalid={!!errors.goalId}>
            <SelectValue placeholder="Select a goal from Planning" />
          </SelectTrigger>
          <SelectContent>
            {assignableGoals.map((g) => (
              <SelectItem key={g.id} value={g.id}>{g.title} (FY {g.fiscalYear})</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {fieldError("goalId")}
      </div>

      <div className="space-y-2">
        <Label htmlFor="assignment-officer">Assigned Officer</Label>
        <Select value={officerId} onValueChange={setOfficerId}>
          <SelectTrigger id="assignment-officer" className="w-full" aria-invalid={!!errors.officerId}>
            <SelectValue placeholder="Select an officer" />
          </SelectTrigger>
          <SelectContent>
            {assignableOfficers.map((o) => (
              <SelectItem key={o.id} value={o.id}>
                {fullName(o)}, {o.department}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {fieldError("officerId")}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="assignment-target">Target</Label>
          <Input
            id="assignment-target"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="0"
            value={target}
            disabled={reassignOnly}
            onChange={(e) => setTarget(e.target.value)}
            aria-invalid={!!errors.target}
          />
          {fieldError("target")}
        </div>

        <div className="space-y-2">
          <Label htmlFor="assignment-priority">Priority</Label>
          <Select value={priority} onValueChange={setPriority} disabled={reassignOnly}>
            <SelectTrigger id="assignment-priority" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ASSIGNMENT_PRIORITIES.map((p) => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="assignment-start">Start Date</Label>
          <Input
            id="assignment-start"
            type="date"
            value={startDate}
            disabled={reassignOnly}
            onChange={(e) => setStartDate(e.target.value)}
            aria-invalid={!!errors.startDate}
          />
          {fieldError("startDate")}
        </div>

        <div className="space-y-2">
          <Label htmlFor="assignment-deadline">Deadline</Label>
          <Input
            id="assignment-deadline"
            type="date"
            value={deadline}
            disabled={reassignOnly}
            onChange={(e) => setDeadline(e.target.value)}
            aria-invalid={!!errors.deadline}
          />
          {fieldError("deadline")}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="assignment-notes">Notes</Label>
        <Textarea
          id="assignment-notes"
          placeholder="Optional notes for the officer (Maelezo)"
          value={notes}
          disabled={reassignOnly}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">
          {mode === "create" ? "Assign goal" : mode === "reassign" ? "Reassign officer" : "Save changes"}
        </Button>
      </DialogFooter>
    </form>
  );
}
