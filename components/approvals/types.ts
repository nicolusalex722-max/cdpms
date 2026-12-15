// components/approvals/types.ts

export type ApprovalStatus = "Pending" | "Approved" | "Rejected" | "Returned";

export const APPROVAL_STATUSES: ApprovalStatus[] = ["Pending", "Approved", "Returned", "Rejected"];

/** One submitted activity report, seen from the reviewer's side. */
export interface ApprovalRow {
  /** Same id as the activity it belongs to */
  id: string;
  activity: string;
  officer: string;
  submittedDate: string;
  status: ApprovalStatus;
  comments?: string;
  quarter: 1 | 2 | 3 | 4;
  quantity: number;
  target: number;
  /** Number of evidence files attached */
  evidence: number;
}

export interface ApprovalFilters {
  query: string;
  status: ApprovalStatus | "all";
  quarter: "all" | "1" | "2" | "3" | "4";
}

export const DEFAULT_APPROVAL_FILTERS: ApprovalFilters = {
  query: "",
  status: "all",
  quarter: "all",
};
