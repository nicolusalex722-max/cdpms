// components/evidence/evidence-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Upload } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Notice } from "@/components/shared/notice";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { EvidenceSummary } from "./evidence-summary";
import { EvidenceFilter } from "./evidence-filter";
import { GalleryView } from "./gallery-view";
import { EvidenceTable } from "./evidence-table";
import { ImagePreview } from "./image-preview";
import { UploadDialog } from "./upload-dialog";
import { EmptyEvidence } from "./empty-evidence";
import { activityRows, isEditable } from "@/lib/cdpms/activities";
import {
  createEvidence,
  deriveEvidence,
  filterEvidence,
  isEvidenceFiltered,
} from "@/lib/cdpms/evidence";
import {
  DEFAULT_EVIDENCE_FILTERS,
  type EvidenceFilters,
  type EvidenceItem,
  type EvidenceView,
} from "./types";

interface NoticeState {
  tone: "success" | "warning";
  text: string;
}

export function EvidencePage() {
  // TODO: share this state with the Activities page (store or API) so attachments stay in sync
  const [items, setItems] = useState<EvidenceItem[]>(() => deriveEvidence(activityRows));
  const [filters, setFilters] = useState<EvidenceFilters>(DEFAULT_EVIDENCE_FILTERS);
  const [view, setView] = useState<EvidenceView>("gallery");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [removing, setRemoving] = useState<EvidenceItem | null>(null);
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const visible = useMemo(() => filterEvidence(items, filters), [items, filters]);
  const paginatedItems = useMemo(
    () => visible.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [visible, currentPage, pageSize],
  );
  const dirty = isEvidenceFiltered(filters);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const activityOptions = useMemo(
    () => activityRows.filter((a) => items.some((i) => i.activityId === a.id)).map((a) => ({ id: a.id, label: `${a.goal} (Q${a.quarter})` })),
    [items],
  );

  // Only drafts and returned reports can take new evidence
  const uploadTargets = activityRows
    .filter((a) => isEditable(a.status))
    .map((a) => ({ id: a.id, label: `${a.goal} (Q${a.quarter}, ${a.status})` }));

  const previewIndex = visible.findIndex((i) => i.id === previewId);
  const previewing = previewIndex >= 0 ? visible[previewIndex] : null;

  const say = (text: string, tone: NoticeState["tone"] = "success") => setNotice({ tone, text });

  function handleUpload(files: File[], activityId: string) {
    const activity = activityRows.find((a) => a.id === activityId);
    if (!activity) return;
    setItems((prev) => [...files.map((f) => createEvidence(f, activity)), ...prev]);
    say(`${files.length} ${files.length === 1 ? "file was" : "files were"} added to "${activity.goal}".`);
  }

  function handleDownload(item: EvidenceItem) {
    if (!item.url) {
      // TODO: link to the stored file once uploads go to real storage
      say("This is a sample file with no stored copy. Files you upload here can be downloaded.", "warning");
      return;
    }
    const a = document.createElement("a");
    a.href = item.url;
    a.download = item.name;
    a.click();
  }

  function confirmRemove() {
    if (!removing) return;
    if (removing.url) URL.revokeObjectURL(removing.url);
    setItems((prev) => prev.filter((i) => i.id !== removing.id));
    say(`"${removing.name}" was removed.`);
    setRemoving(null);
  }

  function navigate(delta: -1 | 1) {
    const next = visible[previewIndex + delta];
    if (next) setPreviewId(next.id);
  }

  const handlers = {
    onOpen: (i: EvidenceItem) => setPreviewId(i.id),
    onDownload: handleDownload,
    onDelete: setRemoving,
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Evidence"
        description="Manage activity attachments and photos."
        actions={
          <Button onClick={() => setUploadOpen(true)}>
            <Upload className="mr-2 h-4 w-4" /> Upload
          </Button>
        }
      />

      {notice && (
        <Notice tone={notice.tone} onDismiss={() => setNotice(null)}>
          {notice.text}
        </Notice>
      )}

      <EvidenceSummary items={items} />

      <EvidenceFilter
        value={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_EVIDENCE_FILTERS)}
        dirty={dirty}
        activities={activityOptions}
        view={view}
        onViewChange={setView}
      />

      {paginatedItems.length === 0 ? (
        <EmptyEvidence
          filtered={items.length > 0 && dirty}
          onUpload={() => setUploadOpen(true)}
          onReset={() => setFilters(DEFAULT_EVIDENCE_FILTERS)}
        />
      ) : view === "gallery" ? (
        <GalleryView items={visible} {...handlers} />
      ) : (
        <>
          <EvidenceTable items={paginatedItems} {...handlers} />

          <DataTablePagination
            totalCount={visible.length}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            recordLabel="evidence items"
          />
        </>
      )}

      <ImagePreview
        item={previewing}
        index={previewIndex}
        count={visible.length}
        onOpenChange={(open) => !open && setPreviewId(null)}
        onNavigate={navigate}
        onDownload={handleDownload}
      />

      <UploadDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        targets={uploadTargets}
        onUpload={handleUpload}
      />

      <ConfirmDialog
        open={!!removing}
        onOpenChange={(open) => !open && setRemoving(null)}
        destructive
        title="Remove this file?"
        description={`"${removing?.name ?? ""}" will be detached from its activity report.`}
        confirmLabel="Remove"
        onConfirm={confirmRemove}
      />
    </div>
  );
}
