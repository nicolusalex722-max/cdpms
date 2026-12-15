// lib/cdpms/approvals.ts

import { activityRows, quarterTarget } from "./activities";
import { getProfile } from "./settings";
import {
  DEFAULT_APPROVAL_FILTERS,
  type ApprovalFilters,
  type ApprovalRow,
  type ApprovalStatus,
} from "@/components/approvals/types";
import type { Activity, ActivityStatusValue } from "@/components/activities/types";

/**
 * Approvals are not a separate dataset: they are the submitted activities,
 * viewed by the reviewer. One source of truth means a decision here is the
 * same decision the officer sees on the Activities page.
 */
const STATUS_MAP: Record<Exclude<ActivityStatusValue, "Draft">, ApprovalStatus> = {
  Submitted: "Pending",
  Approved: "Approved",
  Returned: "Returned",
  Rejected: "Rejected",
};

/** Drafts never reached a reviewer, so they are not approvals. */
export const isApproval = (a: Activity) => a.status !== "Draft";

export const isReviewerRole = () => (["Supervisor", "Administrator"] as string[]).includes(getProfile().role);

function submittedDateOf(a: Activity) {
  const last = [...a.timeline].reverse().find((e) => /submitted/i.test(e.action));
  return last?.date ?? a.updatedAt;
}

export function toApprovalRow(a: Activity): ApprovalRow {
  return {
    id: a.id,
    activity: a.goal,
    officer: a.author,
    submittedDate: submittedDateOf(a),
    status: STATUS_MAP[a.status as Exclude<ActivityStatusValue, "Draft">],
    comments: a.reviewerComment,
    quarter: a.quarter,
    quantity: a.quantity,
    target: quarterTarget(a.goalId, a.quarter),
    evidence: a.files.length,
  };
}

/** Pending first, so the reviewer's queue is on top. */
export function deriveApprovals(activities: Activity[]): ApprovalRow[] {
  const order: Record<ApprovalStatus, number> = { Pending: 0, Returned: 1, Approved: 2, Rejected: 3 };
  return activities
    .filter(isApproval)
    .map(toApprovalRow)
    .sort((a, b) => order[a.status] - order[b.status]);
}

export function summarizeApprovals(rows: ApprovalRow[]) {
  const count = (s: ApprovalStatus) => rows.filter((r) => r.status === s).length;
  return {
    pending: count("Pending"),
    approved: count("Approved"),
    rejected: count("Rejected"),
    returned: count("Returned"),
  };
}

export const isApprovalFiltered = (f: ApprovalFilters) =>
  (Object.keys(DEFAULT_APPROVAL_FILTERS) as (keyof ApprovalFilters)[]).some(
    (k) => f[k] !== DEFAULT_APPROVAL_FILTERS[k],
  );

export function filterApprovals(rows: ApprovalRow[], f: ApprovalFilters) {
  const q = f.query.trim().toLowerCase();
  return rows.filter(
    (r) =>
      (!q || r.activity.toLowerCase().includes(q) || r.officer.toLowerCase().includes(q)) &&
      (f.status === "all" || r.status === f.status) &&
      (f.quarter === "all" || String(r.quarter) === f.quarter),
  );
}

export const approvalRows: ApprovalRow[] = deriveApprovals(activityRows);
