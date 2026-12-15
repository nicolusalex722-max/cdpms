// components/evidence/empty-evidence.tsx

import { Paperclip, SearchX } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

interface EmptyEvidenceProps {
  /** True when files exist but the current filters hide them all. */
  filtered?: boolean;
  onUpload?: () => void;
  onReset?: () => void;
}

export function EmptyEvidence({ filtered, onUpload, onReset }: EmptyEvidenceProps) {
  const Icon = filtered ? SearchX : Paperclip;

  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>{filtered ? "No files match your filters" : "No evidence uploaded yet"}</EmptyTitle>
        <EmptyDescription>
          {filtered
            ? "Try a different search, file type, quarter or activity."
            : "Upload registers, minutes and photos to support your activity reports."}
        </EmptyDescription>
      </EmptyHeader>

      {filtered ? (
        <Button variant="outline" onClick={onReset}>Clear filters</Button>
      ) : (
        <Button onClick={onUpload}>Upload Evidence</Button>
      )}
    </Empty>
  );
}
