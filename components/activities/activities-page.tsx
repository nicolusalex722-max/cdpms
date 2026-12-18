// components/activities/activities-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Notice } from "@/components/shared/notice";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { ActivitiesSummary } from "./activities-summary";
import { ActivityFilter } from "./activity-filter";
import { ActivitiesTable } from "./activities-table";
import { ActivityCard } from "./activity-card";
import { ActivityDetailsDialog } from "./activity-details";
import { ActivityForm } from "./activity-form";
import { ActivityReviewDialog } from "./activity-review-dialog";
import { EmptyActivities } from "./empty-activities";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import {
  activityRows,
  createActivity,
  filterActivities,
  isActivityFiltered,
  transition,
  updateActivity,
  withFiles,
} from "@/lib/cdpms/activities";
import {
  DEFAULT_ACTIVITY_FILTERS,
  type Activity,
  type ActivityFilters,
  type ActivityFormValues,
  type AttachmentFile,
  type ReviewDecision,
} from "./types";

interface NoticeState {
  tone: "success" | "warning";
  text: string;
}

export function ActivitiesPage() {
  // TODO: replace local state with your API / server actions
  const [activities, setActivities] = useState<Activity[]>(activityRows);
  const [filters, setFilters] = useState<ActivityFilters>(DEFAULT_ACTIVITY_FILTERS);

  const [form, setForm] = useState<{ open: boolean; activity: Activity | null }>({ open: false, activity: null });
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [reviewing, setReviewing] = useState<Activity | null>(null);
  const [deleting, setDeleting] = useState<Activity | null>(null);
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const visible = useMemo(() => filterActivities(activities, filters), [activities, filters]);
  const paginatedActivities = useMemo(
    () => visible.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [visible, currentPage, pageSize],
  );
  const dirty = isActivityFiltered(filters);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Read from the list so the details dialog always shows the latest state
  const viewing = activities.find((a) => a.id === viewingId) ?? null;

  const say = (text: string, tone: NoticeState["tone"] = "success") => setNotice({ tone, text });
  const replace = (next: Activity) => setActivities((prev) => prev.map((a) => (a.id === next.id ? next : a)));

  const openNew = () => setForm({ open: true, activity: null });
  const openEdit = (a: Activity) => {
    setViewingId(null);
    setForm({ open: true, activity: a });
  };

  function handleSave(values: ActivityFormValues, intent: "draft" | "submit") {
    const status = intent === "draft" ? "Draft" : "Submitted";

    if (form.activity) replace(updateActivity(form.activity, values, status));
    else setActivities((prev) => [createActivity(values, status), ...prev]);

    say(intent === "draft" ? "Draft saved." : "Activity submitted for review.");
  }

  function handleSubmit(a: Activity) {
    // Submitting from the table skips the form, so check what the form would check
    if (!a.achievements.trim() || a.description.trim().length < 10) {
      say("Add a description and achievements before submitting. Open Edit to complete the report.", "warning");
      return;
    }
    replace(transition(a, "Submitted", a.status === "Returned" ? "Resubmitted for review" : "Submitted for review"));
    setViewingId(null);
    say("Activity submitted for review.");
  }

  function handleReview(a: Activity, decision: ReviewDecision, comment: string) {
    const actions = { Approved: "Approved", Returned: "Returned for changes", Rejected: "Rejected" } as const;
    // TODO: on approval, add a.quantity to the goal's quarter actuals
    replace(transition(a, decision, actions[decision], comment));
    setReviewing(null);
    setViewingId(null);
    say(`Activity ${decision.toLowerCase()}.`);
  }

  const setFiles = (a: Activity, files: AttachmentFile[], action: string) => replace(withFiles(a, files, action));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Activities"
        description="Manage and track community development activities."
        actions={
          <Button onClick={openNew}>
            <Plus className="mr-2 h-4 w-4" /> New Activity
          </Button>
        }
      />

      {notice && (
        <Notice tone={notice.tone} onDismiss={() => setNotice(null)}>
          {notice.text}
        </Notice>
      )}

      <ActivitiesSummary activities={activities} />

      <ActivityFilter
        value={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_ACTIVITY_FILTERS)}
        dirty={dirty}
      />

      {paginatedActivities.length === 0 ? (
        <EmptyActivities
          filtered={activities.length > 0 && dirty}
          onStart={openNew}
          onReset={() => setFilters(DEFAULT_ACTIVITY_FILTERS)}
        />
      ) : (
        <>
          {/* Cards on small screens, table from md up */}
          <div className="grid gap-4 md:hidden">
            {paginatedActivities.map((a) => (
              <ActivityCard key={a.id} activity={a} onView={(x) => setViewingId(x.id)} />
            ))}
          </div>

          <div className="hidden md:block">
            <ActivitiesTable
              activities={paginatedActivities}
              onView={(a) => setViewingId(a.id)}
              onEdit={openEdit}
              onSubmit={handleSubmit}
              onReview={setReviewing}
              onDelete={setDeleting}
            />
          </div>

          <DataTablePagination
            totalCount={visible.length}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            recordLabel="activities"
          />
        </>
      )}

      <ActivityDetailsDialog
        activity={viewing}
        onOpenChange={(open) => !open && setViewingId(null)}
        onEdit={openEdit}
        onSubmit={handleSubmit}
        onReview={(a) => {
          setViewingId(null);
          setReviewing(a);
        }}
        onAddFiles={(a, files) => setFiles(a, [...a.files, ...files], `${files.length} file(s) attached`)}
        onRemoveFile={(a, file) => setFiles(a, a.files.filter((f) => f.id !== file.id), `Removed ${file.name}`)}
        onFileError={(m) => say(m, "warning")}
      />

      <ActivityForm
        open={form.open}
        onOpenChange={(open) => setForm((f) => ({ ...f, open }))}
        activity={form.activity}
        existing={activities}
        onSave={handleSave}
      />

      <ActivityReviewDialog
        activity={reviewing}
        onOpenChange={(open) => !open && setReviewing(null)}
        onReview={handleReview}
      />

      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        destructive
        title="Delete this draft?"
        description={`The draft for "${deleting?.goal ?? ""}" will be removed permanently. Submitted reports cannot be deleted.`}
        confirmLabel="Delete draft"
        onConfirm={() => {
          if (!deleting) return;
          setActivities((prev) => prev.filter((a) => a.id !== deleting.id));
          setDeleting(null);
          say("Draft deleted.");
        }}
      />
    </div>
  );
}
