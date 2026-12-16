// components/activities/types.ts

/** Renamed from `ActivityStatus` so it no longer clashes with the <ActivityStatus /> component. */
export type ActivityStatusValue = "Draft" | "Submitted" | "Approved" | "Rejected" | "Returned";

export const ACTIVITY_STATUSES: ActivityStatusValue[] = [
  "Draft",
  "Submitted",
  "Returned",
  "Approved",
  "Rejected",
];

export type ReviewDecision = "Approved" | "Returned" | "Rejected";

/** What the table needs. */
export interface ActivityRow {
  id: string;
  goal: string;
  quarter: 1 | 2 | 3 | 4;
  status: ActivityStatusValue;
  updatedAt: string;
  attachments: number;
}

export interface AttachmentFile {
  id: string;
  name: string;
  size: string;
}

export interface TimelineEntry {
  date: string;
  action: string;
  by?: string;
}

/** Full record: one quarterly activity report for one goal (a row of Fomu Na. 3). */
export interface Activity extends ActivityRow {
  goalId: string;
  /** The goal assignment this report belongs to (Goal -> GoalAssignment -> Activity) */
  assignmentId?: string;
  author: string;
  /** Quantity achieved in the quarter, compared with the goal's quarter target */
  quantity: number;
  description: string;
  achievements: string;
  challenges: string;
  remarks: string;
  /** Feedback from the reviewer when returned or rejected */
  reviewerComment?: string;
  files: AttachmentFile[];
  timeline: TimelineEntry[];
}

export interface ActivityFormValues {
  goalId: string;
  quarter: 1 | 2 | 3 | 4;
  quantity: number;
  description: string;
  achievements: string;
  challenges: string;
  remarks: string;
}

export interface ActivityFilters {
  query: string;
  status: ActivityStatusValue | "all";
  quarter: "all" | "1" | "2" | "3" | "4";
}

export const DEFAULT_ACTIVITY_FILTERS: ActivityFilters = {
  query: "",
  status: "all",
  quarter: "all",
};
