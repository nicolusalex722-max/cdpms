// components/evidence/upload-dialog.tsx
"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { FileText, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ACCEPT, MAX_BYTES, fileProblem, formatBytes } from "@/lib/cdpms/evidence";
import { cn } from "@/lib/utils";

export interface UploadTarget {
  id: string;
  label: string;
}

interface UploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Activities that can still take evidence (drafts and returned reports) */
  targets: UploadTarget[];
  onUpload: (files: File[], activityId: string) => void;
}

export function UploadDialog({ open, onOpenChange, targets, onUpload }: UploadDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload Evidence</DialogTitle>
          <DialogDescription>
            Attach registers, minutes or photos to an activity report. Up to {formatBytes(MAX_BYTES)} per file.
          </DialogDescription>
        </DialogHeader>

        {/* Dialog content unmounts on close, so staged files reset each time */}
        <UploadBody
          targets={targets}
          onCancel={() => onOpenChange(false)}
          onUpload={(files, id) => {
            onUpload(files, id);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

interface Staged {
  file: File;
  error: string | null;
}

function UploadBody({
  targets,
  onCancel,
  onUpload,
}: {
  targets: UploadTarget[];
  onCancel: () => void;
  onUpload: (files: File[], activityId: string) => void;
}) {
  const [activityId, setActivityId] = useState("");
  const [staged, setStaged] = useState<Staged[]>([]);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const valid = staged.filter((s) => !s.error);

  function stage(list: FileList | File[]) {
    const next = Array.from(list).map((file) => ({ file, error: fileProblem(file) }));
    setStaged((prev) => [...prev, ...next]);
  }

  const onPick = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) stage(e.target.files);
    e.target.value = "";
  };

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    stage(e.dataTransfer.files);
  }

  function submit() {
    setTouched(true);
    if (!activityId || valid.length === 0) return;
    onUpload(valid.map((s) => s.file), activityId);
  }

  if (targets.length === 0) {
    return (
      <>
        <p className="rounded-lg border bg-muted/40 p-4 text-sm text-muted-foreground">
          Evidence can only be added to draft or returned reports. Start a new activity, or ask for a report to be returned, then come back here.
        </p>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>Close</Button>
        </DialogFooter>
      </>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="ev-activity">Attach to activity</Label>
        <Select value={activityId} onValueChange={setActivityId}>
          <SelectTrigger id="ev-activity" className="w-full" aria-invalid={touched && !activityId}>
            <SelectValue placeholder="Select an activity" />
          </SelectTrigger>
          <SelectContent>
            {targets.map((t) => <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>)}
          </SelectContent>
        </Select>
        {touched && !activityId && <p className="text-xs text-destructive">Choose which activity this evidence supports.</p>}
      </div>

      <label
        htmlFor="ev-files"
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground transition-colors",
          "focus-within:ring-2 focus-within:ring-ring hover:border-primary/50",
          dragging && "border-primary bg-primary/5",
        )}
      >
        <UploadCloud aria-hidden className="h-8 w-8 text-primary" />
        <span>
          <span className="font-medium text-foreground">Drag and drop files here</span> or click to browse
        </span>
        <span className="text-xs">PDF, Word, Excel, CSV, photos or ZIP</span>
        <input ref={input} id="ev-files" type="file" multiple accept={ACCEPT} className="sr-only" onChange={onPick} />
      </label>

      {staged.length > 0 && (
        <ul className="max-h-48 divide-y overflow-y-auto rounded-lg border text-sm">
          {staged.map((s, i) => (
            <li key={`${s.file.name}-${i}`} className="flex items-center gap-3 px-3 py-2">
              <FileText aria-hidden className={cn("h-4 w-4 shrink-0", s.error ? "text-destructive" : "text-primary")} />
              <div className="min-w-0 flex-1">
                <p className="truncate">{s.file.name}</p>
                <p className={cn("text-xs", s.error ? "text-destructive" : "text-muted-foreground")}>
                  {s.error ?? formatBytes(s.file.size)}
                </p>
              </div>
              <Button variant="ghost" size="icon" className="h-7 w-7" aria-label={`Remove ${s.file.name}`} onClick={() => setStaged((p) => p.filter((_, j) => j !== i))}>
                <X className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}

      {touched && valid.length === 0 && <p className="text-xs text-destructive">Add at least one valid file.</p>}

      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button onClick={submit}>
          Upload{valid.length > 0 && ` ${valid.length} ${valid.length === 1 ? "file" : "files"}`}
        </Button>
      </DialogFooter>
    </div>
  );
}
