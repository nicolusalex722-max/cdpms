// components/activity-details/activity-details-page.tsx
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FileQuestion } from "lucide-react";

import { Notice } from "@/components/shared/notice";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { ActivityForm } from "@/components/activities/activity-form";
import { ApprovalDialog } from "@/components/approvals/approval-dialog";
import { ImagePreview } from "@/components/evidence/image-preview";
import { UploadDialog } from "@/components/evidence/upload-dialog";
import { ActivityHeader } from "./activity-header";
import { ActivitySummary } from "./activity-summary";
import { ActivityOverview } from "./activity-overview";
import { ActivityProgress } from "./activity-progress";
import { ActivityEvidence } from "./activity-evidence";
import { ActivityTimeline } from "./activity-timeline";
import { ActivityApproval } from "./activity-approval";
import { ActivityComments } from "./activity-comments";
import { ActivityActions } from "./activity-actions";
import {
  activityRows,
  getActivity,
  isEditable,
  transition,
  updateActivity,
  withFiles,
} from "@/lib/cdpms/activities";
import { createEvidence, deriveEvidence } from "@/lib/cdpms/evidence";
import { currentUser } from "@/lib/cdpms/user";
import type { Activity, ActivityFormValues, ReviewDecision } from "@/components/activities/types";
import type { EvidenceItem } from "@/components/evidence/types";
import type { ActivityComment } from "./types";

interface NoticeState {
  tone: "success" | "warning";
  text: string;
}

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export function ActivityDetailsPage({ activityId }: { activityId: string }) {
  // TODO: load the activity (and its comments) from your API
  const [activity, setActivity] = useState<Activity | null>(() => getActivity(activityId));

  if (!activity) {
    return (
      <Empty className="border bg-card">
        <EmptyHeader>
          <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
            <FileQuestion className="h-6 w-6" />
          </EmptyMedia>
          <EmptyTitle>Activity not found</EmptyTitle>
          <EmptyDescription>It may have been deleted, or the link is wrong.</EmptyDescription>
        </EmptyHeader>
        <Button asChild><Link href="/activities">Back to Activities</Link></Button>
      </Empty>
    );
  }

  return <Loaded activity={activity} setActivity={(a) => setActivity(a)} />;
}

function Loaded({ activity: a, setActivity }: { activity: Activity; setActivity: (a: Activity) => void }) {
  const [comments, setComments] = useState<ActivityComment[]>(() =>
    a.reviewerComment
      ? [{ id: "c0", author: "Reviewer", text: a.reviewerComment, date: a.updatedAt }]
      : [],
  );
  const [urls, setUrls] = useState<Record<string, string>>({});

  const [formOpen, setFormOpen] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [removing, setRemoving] = useState<EvidenceItem | null>(null);
  const [notice, setNotice] = useState<NoticeState | null>(null);

  const editable = isEditable(a.status);
  const say = (text: string, tone: NoticeState["tone"] = "success") => setNotice({ tone, text });

  // Evidence is derived from the activity's files; uploaded files add a local preview URL
  const evidence = useMemo(
    () => deriveEvidence([a]).map((i) => ({ ...i, url: urls[i.id] })),
    [a, urls],
  );
  const previewIndex = evidence.findIndex((i) => i.id === previewId);
  const previewing = previewIndex >= 0 ? evidence[previewIndex] : null;

  function handleSave(values: ActivityFormValues, intent: "draft" | "submit") {
    setActivity(updateActivity(a, values, intent === "draft" ? "Draft" : "Submitted"));
    say(intent === "draft" ? "Draft saved." : "Activity submitted for review.");
  }

  function handleSubmit() {
    // Submitting from here skips the form, so check what the form would check
    const problems = [
      a.description.trim().length < 10 && "a description",
      !a.achievements.trim() && "achievements",
    ].filter(Boolean);
    if (problems.length) {
      say(`Add ${problems.join(" and ")} before submitting. Use Edit Activity to complete the report.`, "warning");
      return;
    }
    setActivity(transition(a, "Submitted", a.status === "Returned" ? "Resubmitted for review" : "Submitted for review"));
    say("Activity submitted for review.");
  }

  function handleDecide(_a: Activity, decision: ReviewDecision, comment: string) {
    const actions = { Approved: "Approved", Returned: "Returned for changes", Rejected: "Rejected" } as const;
    // TODO: on approval, add a.quantity to the goal's quarter actuals
    setActivity(transition(a, decision, actions[decision], comment));
    if (comment) setComments((c) => [...c, { id: crypto.randomUUID(), author: currentUser.name, text: comment, date: today() }]);
    setReviewing(false);
    say(`Activity ${decision.toLowerCase()}.`);
  }

  function handleUpload(files: File[]) {
    const created = files.map((f) => createEvidence(f, a));
    setUrls((u) => ({ ...u, ...Object.fromEntries(created.map((c) => [c.id, c.url ?? ""])) }));
    setActivity(
      withFiles(
        a,
        [...a.files, ...created.map((c) => ({ id: c.id, name: c.name, size: c.size }))],
        `${created.length} file(s) attached`,
      ),
    );
    say(`${created.length} ${created.length === 1 ? "file was" : "files were"} attached.`);
  }

  function handleDownload(item: EvidenceItem) {
    if (!item.url) {
      say("This is a sample file with no stored copy. Files you upload here can be downloaded.", "warning");
      return;
    }
    const link = document.createElement("a");
    link.href = item.url;
    link.download = item.name;
    link.click();
  }

  function confirmRemove() {
    if (!removing) return;
    setActivity(withFiles(a, a.files.filter((f) => f.id !== removing.id), `Removed ${removing.name}`));
    say(`"${removing.name}" was removed.`);
    setRemoving(null);
  }

  return (
    <div className="space-y-6">
      <ActivityHeader
        activity={a}
        onPrint={() => window.print()}
        onExport={() => say("PDF export is not connected yet. Add it in lib/cdpms/export.ts.", "warning")}
      />

      {notice && (
        <Notice tone={notice.tone} onDismiss={() => setNotice(null)}>
          {notice.text}
        </Notice>
      )}

      <ActivitySummary activity={a} />

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <ActivityOverview activity={a} />
          <ActivityProgress activity={a} />
          <ActivityEvidence
            items={evidence}
            canUpload={editable}
            onUpload={() => setUploadOpen(true)}
            onOpen={(i) => setPreviewId(i.id)}
            onDownload={handleDownload}
            onDelete={setRemoving}
          />
          <ActivityTimeline entries={a.timeline} />
          <ActivityComments
            comments={comments}
            onPost={(text) =>
              setComments((c) => [...c, { id: crypto.randomUUID(), author: currentUser.name, text, date: today() }])
            }
          />
        </div>

        <div className="space-y-6">
          <ActivityApproval activity={a} />
          <ActivityActions
            activity={a}
            onEdit={() => setFormOpen(true)}
            onSubmit={handleSubmit}
            onReview={() => setReviewing(true)}
            onUpload={() => setUploadOpen(true)}
          />
        </div>
      </div>

      <ActivityForm
        open={formOpen}
        onOpenChange={setFormOpen}
        activity={a}
        existing={activityRows}
        onSave={handleSave}
      />

      <ApprovalDialog
        activity={reviewing ? a : null}
        onOpenChange={(open) => !open && setReviewing(false)}
        onDecide={handleDecide}
      />

      <UploadDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        targets={editable ? [{ id: a.id, label: `${a.goal} (Q${a.quarter})` }] : []}
        onUpload={(files) => handleUpload(files)}
      />

      <ImagePreview
        item={previewing}
        index={previewIndex}
        count={evidence.length}
        onOpenChange={(open) => !open && setPreviewId(null)}
        onNavigate={(d) => {
          const next = evidence[previewIndex + d];
          if (next) setPreviewId(next.id);
        }}
        onDownload={handleDownload}
      />

      <ConfirmDialog
        open={!!removing}
        onOpenChange={(open) => !open && setRemoving(null)}
        destructive
        title="Remove this file?"
        description={`"${removing?.name ?? ""}" will be detached from this report.`}
        confirmLabel="Remove"
        onConfirm={confirmRemove}
      />
    </div>
  );
}
