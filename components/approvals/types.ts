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

/** Action a reviewer can take on a submission from the Actions menu. */
export type ApprovalAction = "approve" | "return" | "reject";

export interface ApprovalActionDef {
  action: ApprovalAction;
  label: string;
  status: ApprovalStatus;
}

export const APPROVAL_ACTIONS: ApprovalActionDef[] = [
  { action: "approve", label: "Approve", status: "Approved" },
  { action: "return", label: "Return for Revision", status: "Returned" },
  { action: "reject", label: "Reject", status: "Rejected" },
];

/** Which status-changing actions are valid for a given submission status. */
export function validActionsFor(status: ApprovalStatus): ApprovalAction[] {
  switch (status) {
    case "Pending":
      return ["approve", "return", "reject"];
    case "Returned":
      return ["approve", "reject"];
    case "Approved":
    case "Rejected":
      return [];
  }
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
