// components/activity-details/activity-evidence.tsx

import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GalleryView } from "@/components/evidence/gallery-view";
import type { EvidenceHandlers } from "@/components/evidence/attachment-card";
import type { EvidenceItem } from "@/components/evidence/types";

interface ActivityEvidenceProps extends EvidenceHandlers {
  items: EvidenceItem[];
  /** Upload is offered only while the report can still be edited */
  canUpload: boolean;
  onUpload: () => void;
}

export function ActivityEvidence({ items, canUpload, onUpload, ...handlers }: ActivityEvidenceProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Evidence Gallery ({items.length})</CardTitle>
        {canUpload && (
          <Button size="sm" variant="outline" onClick={onUpload} className="print:hidden">
            <Upload className="mr-2 h-4 w-4" /> Upload
          </Button>
        )}
      </CardHeader>

      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No evidence attached.{canUpload && " Add registers, minutes or photos to support this report."}
          </p>
        ) : (
          <GalleryView items={items} {...handlers} />
        )}
      </CardContent>
    </Card>
  );
}
