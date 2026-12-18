// components/goal-assignment/goal-assignment-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Notice } from "@/components/shared/notice";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { getProfile } from "@/lib/cdpms/settings";
import {
  createAssignment,
  currentOfficer,
  filterAssignments,
  isAssignmentFiltered,
  reassignAssignment,
  sampleAssignments,
  updateAssignment,
} from "./data";
import { EmptyAssignments } from "./empty-assignments";
import { GoalAssignmentFilter } from "./goal-assignment-filter";
import { GoalAssignmentForm, type GoalAssignmentFormMode } from "./goal-assignment-form";
import { GoalAssignmentSummary } from "./goal-assignment-summary";
import { GoalAssignmentTable } from "./goal-assignment-table";
import {
  DEFAULT_ASSIGNMENT_FILTERS,
  type GoalAssignment,
  type GoalAssignmentFilters,
  type GoalAssignmentFormValues,
} from "./types";

/** Supervisors (and administrators) manage assignments; officers only see their own. */
const canManageAssignments = () =>
  (["Supervisor", "Administrator"] as string[]).includes(getProfile().role);

export function GoalAssignmentPage() {
  // TODO: replace local state with your API / server actions
  const [assignments, setAssignments] = useState<GoalAssignment[]>(sampleAssignments);
  const [filters, setFilters] = useState<GoalAssignmentFilters>(DEFAULT_ASSIGNMENT_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [mode, setMode] = useState<GoalAssignmentFormMode>("create");
  const [editing, setEditing] = useState<GoalAssignment | null>(null);
  const [removing, setRemoving] = useState<GoalAssignment | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const manage = canManageAssignments();
  const officer = currentOfficer();

  // Officers only view their own assigned goals; supervisors see everything.
  const own = useMemo(
    () => (manage || !officer ? assignments : assignments.filter((a) => a.officerId === officer.id)),
    [assignments, manage, officer],
  );
  const visible = useMemo(() => filterAssignments(own, filters), [own, filters]);
  const paginatedAssignments = useMemo(
    () => visible.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [visible, currentPage, pageSize],
  );
  const dirty = isAssignmentFiltered(filters);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  function openCreate() {
    setEditing(null);
    setMode("create");
    setFormOpen(true);
  }

  function openEdit(assignment: GoalAssignment) {
    setEditing(assignment);
    setMode("edit");
    setFormOpen(true);
  }

  function openReassign(assignment: GoalAssignment) {
    setEditing(assignment);
    setMode("reassign");
    setFormOpen(true);
  }

  function handleSubmit(values: GoalAssignmentFormValues) {
    if (!editing) {
      const created = createAssignment(values);
      setAssignments((prev) => [created, ...prev]);
      setNotice(`"${created.goalTitle}" was assigned to ${created.officerName}.`);
    } else if (mode === "reassign") {
      const next = reassignAssignment(editing, values.officerId);
      setAssignments((prev) => prev.map((a) => (a.id === editing.id ? next : a)));
      setNotice(`"${editing.goalTitle}" was reassigned to ${next.officerName}.`);
    } else {
      setAssignments((prev) => prev.map((a) => (a.id === editing.id ? updateAssignment(a, values) : a)));
      setNotice(`The assignment of "${editing.goalTitle}" was updated.`);
    }
  }

  function confirmRemove() {
    if (!removing) return;
    setAssignments((prev) => prev.filter((a) => a.id !== removing.id));
    setNotice(`The assignment of "${removing.goalTitle}" was removed.`);
    setRemoving(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Goal Assignment"
        description={
          manage
            ? "Assign planning goals to officers and track their progress."
            : "Goals assigned to you. Create activities against them to report progress."
        }
        actions={
          manage ? (
              <Button onClick={openCreate}>
                <Plus className="mr-2 h-4 w-4" /> Assign Goal
              </Button>
              
          ) : undefined
        }
      />

      {notice && <Notice onDismiss={() => setNotice(null)}>{notice}</Notice>}

      {/* Stats reflect the assignments visible to the signed-in user */}
      <GoalAssignmentSummary assignments={own} />

      <GoalAssignmentFilter
        value={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_ASSIGNMENT_FILTERS)}
        dirty={dirty}
      />

      {paginatedAssignments.length === 0 ? (
        <EmptyAssignments
          filtered={own.length > 0 && dirty}
          onCreate={manage ? openCreate : undefined}
          onReset={() => setFilters(DEFAULT_ASSIGNMENT_FILTERS)}
        />
      ) : (
        <>
          <GoalAssignmentTable
            assignments={paginatedAssignments}
            onEdit={manage ? openEdit : undefined}
            onReassign={manage ? openReassign : undefined}
            onDelete={manage ? setRemoving : undefined}
          />

          <DataTablePagination
            totalCount={visible.length}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            recordLabel="assignments"
          />
        </>
      )}

      <GoalAssignmentForm
        open={formOpen}
        onOpenChange={setFormOpen}
        mode={mode}
        assignment={editing}
        existing={assignments}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={!!removing}
        onOpenChange={(open) => !open && setRemoving(null)}
        destructive
        title="Remove this assignment?"
        description={`"${removing?.goalTitle ?? ""}" will no longer be assigned to ${removing?.officerName ?? "the officer"}. Activities they already reported stay in the system.`}
        confirmLabel="Remove assignment"
        onConfirm={confirmRemove}
      />
    </div>
  );
}
