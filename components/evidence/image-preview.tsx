// components/evidence/image-preview.tsx

import Link from "next/link";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ActivityStatus } from "@/components/activities/activity-status";
import { canModify } from "@/lib/cdpms/evidence";
import { cn } from "@/lib/utils";
import { KIND_ICON, KIND_TINT } from "./file-kind";
import { KIND_LABEL, type EvidenceItem } from "./types";

interface ImagePreviewProps {
  item: EvidenceItem | null;
  /** Position among the files currently shown, for the previous/next buttons */
  index: number;
  count: number;
  onOpenChange: (open: boolean) => void;
  onNavigate: (delta: -1 | 1) => void;
  onDownload: (item: EvidenceItem) => void;
}

export function ImagePreview({ item, index, count, onOpenChange, onNavigate, onDownload }: ImagePreviewProps) {
  return (
    <Dialog open={!!item} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[92vh] overflow-y-auto sm:max-w-4xl"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") onNavigate(-1);
          if (e.key === "ArrowRight") onNavigate(1);
        }}
      >
        {item && (
          <>
            <DialogHeader>
              <DialogTitle className="pr-8 break-all">{item.name}</DialogTitle>
              <DialogDescription>
                File {index + 1} of {count}. Use the arrow keys to move between files.
              </DialogDescription>
            </DialogHeader>

            <Preview item={item} />

            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <Item label="Type">{KIND_LABEL[item.kind]}</Item>
              <Item label="Size">{item.size}</Item>
              <Item label="Uploaded">{item.uploadedBy}, {item.date}</Item>
              <Item label="Activity">{item.activity}</Item>
              <Item label="Quarter">Q{item.quarter}</Item>
              <Item label="Report status"><ActivityStatus status={item.activityStatus} /></Item>
            </dl>

            {!canModify(item) && (
              <p className="rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
                This file is locked because its report has been submitted for review.
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <Button variant="outline" size="icon" aria-label="Previous file" disabled={index <= 0} onClick={() => onNavigate(-1)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" aria-label="Next file" disabled={index >= count - 1} onClick={() => onNavigate(1)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" asChild>
                  <Link href="/activities">Open activities</Link>
                </Button>
                <Button onClick={() => onDownload(item)}>
                  <Download className="mr-2 h-4 w-4" /> Download
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Preview({ item }: { item: EvidenceItem }) {
  if (item.kind === "image" && item.url) {
    return (
      <div className="flex max-h-[55vh] items-center justify-center overflow-hidden rounded-lg border bg-muted/40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.url} alt={item.name} className="max-h-[55vh] w-auto object-contain" />
      </div>
    );
  }

  const Icon = KIND_ICON[item.kind];
  return (
    <div className={cn("flex h-56 flex-col items-center justify-center gap-3 rounded-lg border", KIND_TINT[item.kind])}>
      <Icon aria-hidden className="h-12 w-12" />
      <p className="px-6 text-center text-sm">
        {item.kind === "image"
          ? "Preview is available once the file is stored. This is a sample photo."
          : "A preview is not available for this file type. Download it to open it."}
      </p>
    </div>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 wrap-break-word font-medium">{children}</dd>
    </div>
  );
}
