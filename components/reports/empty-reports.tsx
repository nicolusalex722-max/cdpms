// components/reports/empty-reports.tsx

import { FileText, SearchX } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

interface EmptyReportsProps {
  /** True when reports exist but the current filters hide them all. */
  filtered?: boolean;
  onGenerate?: () => void;
  onReset?: () => void;
}

export function EmptyReports({ filtered, onGenerate, onReset }: EmptyReportsProps) {
  const Icon = filtered ? SearchX : FileText;

  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>{filtered ? "No reports match your filters" : "No reports have been generated yet"}</EmptyTitle>
        <EmptyDescription>
          {filtered
            ? "Try a different search, type, year, quarter or status."
            : "Generate your first report to get started."}
        </EmptyDescription>
      </EmptyHeader>

      {filtered ? (
        <Button variant="outline" onClick={onReset}>Clear filters</Button>
      ) : (
        <Button onClick={onGenerate}>Generate Report</Button>
      )}
    </Empty>
  );
}
