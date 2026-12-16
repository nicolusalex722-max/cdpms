// components/goal-assignment/types.ts

/** Renamed from `AssignmentStatus` so it no longer clashes with the <GoalAssignmentStatus /> component. */
export type AssignmentStatusValue =
  | "assigned"
  | "in-progress"
  | "completed"
  | "overdue";

export const ASSIGNMENT_STATUS_LABEL: Record<AssignmentStatusValue, string> = {
  assigned: "Assigned",
  "in-progress": "In Progress",
  completed: "Completed",
  overdue: "Overdue",
};

export type AssignmentPriority = "High" | "Medium" | "Low";

export const ASSIGNMENT_PRIORITIES: AssignmentPriority[] = ["High", "Medium", "Low"];

export interface AssignmentHistoryEntry {
  action: string;
  date: string;
  by?: string;
}

/**
 * One goal assigned to one officer.
 * Relationship: Goal (Planning) -> GoalAssignment -> Activities.
 */
export interface GoalAssignment {
  id: string;
  goalId: string;
  goalTitle: string;
  officerId: string;
  officerName: string;
  department: string;
  /** Supervisor who made the assignment */
  assignedBy: string;
  target: number;
  /** ISO dates (yyyy-mm-dd); format for display with `formatDate` in data.ts */
  startDate: string;
  deadline: string;
  priority: AssignmentPriority;
  status: AssignmentStatusValue;
  /** 0–100, derived from the goal's quarterly actuals */
  progress: number;
  updatedAt: string;
  notes?: string;
  history: AssignmentHistoryEntry[];
}

export interface GoalAssignmentFormValues {
  goalId: string;
  officerId: string;
  target: number;
  startDate: string;
  deadline: string;
  priority: AssignmentPriority;
  notes?: string;
}

export interface GoalAssignmentFilters {
  query: string;
  status: AssignmentStatusValue | "all";
  priority: AssignmentPriority | "all";
  department: string | "all";
}

export const DEFAULT_ASSIGNMENT_FILTERS: GoalAssignmentFilters = {
  query: "",
  status: "all",
  priority: "all",
  department: "all",
};
