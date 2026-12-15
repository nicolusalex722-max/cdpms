// components/reports/report-card.tsx

import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface ReportCardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  /** Reports already generated for this category */
  count?: number;
  onGenerate: () => void;
  onPreview: () => void;
  previewDisabled?: boolean;
}

export function ReportCard({
  title,
  description,
  icon: Icon = FileText,
  count,
  onGenerate,
  onPreview,
  previewDisabled,
}: ReportCardProps) {
  return (
    <Card className="justify-between">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-base">
          <span className="rounded-lg bg-primary/10 p-2 text-primary">
            <Icon className="h-4 w-4" />
          </span>
          <span className="flex-1">{title}</span>
          {count !== undefined && (
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums text-muted-foreground">
              {count}
            </span>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{description}</p>
        <div className="flex gap-2">
          <Button size="sm" onClick={onGenerate}>Generate</Button>
          <Button size="sm" variant="outline" onClick={onPreview} disabled={previewDisabled}>
            Preview latest
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
