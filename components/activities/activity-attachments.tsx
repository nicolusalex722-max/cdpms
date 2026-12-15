// components/activities/activity-attachments.tsx
"use client";

import { useRef, type ChangeEvent } from "react";
import { FileText, Upload, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { AttachmentFile } from "./types";

const MAX_BYTES = 5 * 1024 * 1024;

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

interface ActivityAttachmentsProps {
  files: AttachmentFile[];
  /** Upload and remove are only offered while the activity can still be edited. */
  editable?: boolean;
  onAdd?: (files: AttachmentFile[]) => void;
  onRemove?: (file: AttachmentFile) => void;
  onReject?: (message: string) => void;
}

export function ActivityAttachments({ files, editable, onAdd, onRemove, onReject }: ActivityAttachmentsProps) {
  const input = useRef<HTMLInputElement>(null);

  function pick(e: ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";

    const tooBig = picked.filter((f) => f.size > MAX_BYTES);
    if (tooBig.length) onReject?.(`${tooBig.map((f) => f.name).join(", ")} is larger than 5 MB.`);

    // TODO: upload the File objects to storage and save the returned URLs
    const ok = picked
      .filter((f) => f.size <= MAX_BYTES)
      .map((f) => ({ id: crypto.randomUUID(), name: f.name, size: formatSize(f.size) }));
    if (ok.length) onAdd?.(ok);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Attachments ({files.length})</CardTitle>

        {editable && (
          <>
            <input ref={input} type="file" multiple className="sr-only" aria-label="Upload attachments" onChange={pick} />
            <Button size="sm" variant="outline" onClick={() => input.current?.click()}>
              <Upload className="mr-2 h-4 w-4" /> Upload
            </Button>
          </>
        )}
      </CardHeader>

      <CardContent>
        {files.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No files attached.{editable && " Add registers, minutes or photos as evidence (up to 5 MB each)."}
          </p>
        ) : (
          <ul className="divide-y text-sm">
            {files.map((f) => (
              <li key={f.id} className="flex items-center gap-3 py-2">
                <FileText aria-hidden className="h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                <span className="text-xs text-muted-foreground">{f.size}</span>
                {editable && (
                  <Button variant="ghost" size="icon" className="h-7 w-7" aria-label={`Remove ${f.name}`} onClick={() => onRemove?.(f)}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
