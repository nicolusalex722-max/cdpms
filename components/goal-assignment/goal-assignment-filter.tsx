// components/goal-assignment/goal-assignment-filter.tsx
"use client";

import { RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEPARTMENTS } from "@/components/users/types";
import {
  ASSIGNMENT_PRIORITIES,
  ASSIGNMENT_STATUS_LABEL,
  type AssignmentStatusValue,
  type GoalAssignmentFilters,
} from "./types";

interface GoalAssignmentFilterProps {
  value: GoalAssignmentFilters;
  onChange: (next: GoalAssignmentFilters) => void;
  onReset: () => void;
  dirty: boolean;
}

export function GoalAssignmentFilter({ value, onChange, onReset, dirty }: GoalAssignmentFilterProps) {
  const set = <K extends keyof GoalAssignmentFilters>(key: K, v: GoalAssignmentFilters[K]) =>
    onChange({ ...value, [key]: v });

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Search assignments"
          placeholder="Search goals, officers..."
          className="pl-9"
          value={value.query}
          onChange={(e) => set("query", e.target.value)}
        />
      </div>

      <Select value={value.status} onValueChange={(v) => set("status", v as GoalAssignmentFilters["status"])}>
        <SelectTrigger aria-label="Filter by status" className="w-full md:w-40">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {(Object.keys(ASSIGNMENT_STATUS_LABEL) as AssignmentStatusValue[]).map((s) => (
            <SelectItem key={s} value={s}>{ASSIGNMENT_STATUS_LABEL[s]}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={value.priority} onValueChange={(v) => set("priority", v as GoalAssignmentFilters["priority"])}>
        <SelectTrigger aria-label="Filter by priority" className="w-full md:w-36">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All priorities</SelectItem>
          {ASSIGNMENT_PRIORITIES.map((p) => (
            <SelectItem key={p} value={p}>{p}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={value.department} onValueChange={(v) => set("department", v)}>
        <SelectTrigger aria-label="Filter by department" className="w-full md:w-44">
          <SelectValue placeholder="Department" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All departments</SelectItem>
          {DEPARTMENTS.map((d) => (
            <SelectItem key={d} value={d}>{d}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        size="icon"
        aria-label="Reset filters"
        disabled={!dirty}
        onClick={onReset}
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
    </div>
  );
}
