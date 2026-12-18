// components/approvals/approvals-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Info, SearchX, Inbox } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Notice } from "@/components/shared/notice";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { ApprovalSummary } from "./approval-summary";
import { ApprovalFilter } from "./approval-filter";
import { ApprovalTable } from "./approval-table";
import { ApprovalDetailsDialog } from "./approval-details";
import { ApprovalDialog } from "./approval-dialog";
import { activityRows, canReview, transition } from "@/lib/cdpms/activities";
import { currentUser } from "@/lib/cdpms/user";
import {
  deriveApprovals,
  filterApprovals,
  isApprovalFiltered,
  isReviewerRole,
} from "@/lib/cdpms/approvals";
import {
  DEFAULT_APPROVAL_FILTERS,
  type ApprovalFilters,
  type ApprovalStatus,
} from "./types";
import type { Activity, ActivityStatusValue, ReviewDecision } from "@/components/activities/types";

export function ApprovalsPage() {
  // TODO: share this state with the Activities page (store or API) so decisions appear in both
  const [activities, setActivities] = useState<Activity[]>(activityRows);
  const [filters, setFilters] = useState<ApprovalFilters>(DEFAULT_APPROVAL_FILTERS);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [reviewing, setReviewing] = useState<Activity | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const rows = useMemo(() => deriveApprovals(activities), [activities]);
  const visible = useMemo(() => filterApprovals(rows, filters), [rows, filters]);
  const paginatedRows = useMemo(
    () => visible.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [visible, currentPage, pageSize],
  );
  const dirty = isApprovalFiltered(filters);
  const reviewer = isReviewerRole();

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const find = (id: string) => activities.find((a) => a.id === id) ?? null;
  const viewing = viewingId ? find(viewingId) : null;

  function handleDecide(a: Activity, decision: ReviewDecision, comment: string) {
    const actions = { Approved: "Approved", Returned: "Returned for changes", Rejected: "Rejected" } as const;
    // TODO: on approval, add a.quantity to the goal's quarter actuals
    setActivities((prev) => prev.map((x) => (x.id === a.id ? transition(x, decision, actions[decision], comment) : x)));
    setReviewing(null);
    setViewingId(null);
    setNotice(`"${a.goal}" was ${decision.toLowerCase()}.`);
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Approvals" description="Review and manage submitted activities." />

      {!reviewer && (
        <div role="note" className="flex items-start gap-3 rounded-lg border border-info/30 bg-info/10 px-4 py-3 text-sm">
          <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-info" />
          <span>
            You can follow the status of submissions here. Only supervisors and administrators can approve, return or reject them.
          </span>
        </div>
      )}

      {notice && <Notice onDismiss={() => setNotice(null)}>{notice}</Notice>}

      <ApprovalSummary rows={rows} />

      <ApprovalFilter
        value={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_APPROVAL_FILTERS)}
        dirty={dirty}
      />

      {paginatedRows.length === 0 ? (
        <Empty className="border bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
              {dirty ? <SearchX className="h-6 w-6" /> : <Inbox className="h-6 w-6" />}
            </EmptyMedia>
            <EmptyTitle>{dirty ? "No submissions match your filters" : "Nothing to review"}</EmptyTitle>
            <EmptyDescription>
              {dirty
                ? "Try a different search, status or quarter."
                : "Submitted activity reports will appear here for review."}
            </EmptyDescription>
          </EmptyHeader>
          {dirty && <Button variant="outline" onClick={() => setFilters(DEFAULT_APPROVAL_FILTERS)}>Clear filters</Button>}
        </Empty>
      ) : (
        <>
          <ApprovalTable
            rows={paginatedRows}
            canReview={(r) => {
              const a = find(r.id);
              return !!a && isReviewerRole() && a.author !== currentUser.shortName;
            }}
            onView={(r) => setViewingId(r.id)}
            onStatusChange={(r, status) => {
              const a = find(r.id);
              if (!a) return;
              const actionLabel: Record<ApprovalStatus, string> = {
                Approved: "Approved",
                Returned: "Returned for changes",
                Rejected: "Rejected",
                Pending:  "Pending",
              };
              setActivities((prev) =>
                prev.map((x) =>
                  x.id === a.id ? transition(x, status as ActivityStatusValue, actionLabel[status], "") : x
                ),
              );
              setNotice(`"${a.goal}" was ${status.toLowerCase()}.`);
            }}
          />

          <DataTablePagination
            totalCount={visible.length}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            recordLabel="approvals"
          />
        </>
      )}

      <ApprovalDetailsDialog
        activity={viewing}
        onOpenChange={(open) => !open && setViewingId(null)}
        canReview={!!viewing && canReview(viewing)}
        onReview={(a) => {
          setViewingId(null);
          setReviewing(a);
        }}
      />

      <ApprovalDialog
        activity={reviewing}
        onOpenChange={(open) => !open && setReviewing(null)}
        onDecide={handleDecide}
      />
    </div>
  );
}
