// components/reports/export-dialog.tsx
"use client";

import { useState } from "react";
import { FileSpreadsheet, FileText, Printer, Table2, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import type { ExportFormat, ExportResult, ReportRow } from "./types";

const FORMATS: { value: ExportFormat; label: string; hint: string; icon: LucideIcon }[] = [
  { value: "pdf", label: "PDF", hint: "Official copy for signing and submission", icon: FileText },
  { value: "excel", label: "Excel", hint: "Editable workbook (.xlsx)", icon: FileSpreadsheet },
  { value: "print", label: "Print", hint: "Print-ready layout of the report", icon: Printer },
  { value: "csv", label: "CSV", hint: "Plain data for other systems", icon: Table2 },
];

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  report: ReportRow | null;
  initialFormat?: ExportFormat;
  onExport: (format: ExportFormat, report: ReportRow) => ExportResult | Promise<ExportResult>;
}

export function ExportDialog({ open, onOpenChange, report, initialFormat = "pdf", onExport }: ExportDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Export Report</DialogTitle>
          <DialogDescription>{report ? report.name : "Choose a format."}</DialogDescription>
        </DialogHeader>

        {/* Mounted only while open, so state resets every time */}
        {report && (
          <ExportBody
            report={report}
            initialFormat={initialFormat}
            onCancel={() => onOpenChange(false)}
            onExport={onExport}
            onDone={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function ExportBody({
  report,
  initialFormat,
  onCancel,
  onExport,
  onDone,
}: {
  report: ReportRow;
  initialFormat: ExportFormat;
  onCancel: () => void;
  onExport: ExportDialogProps["onExport"];
  onDone: () => void;
}) {
  const [format, setFormat] = useState<ExportFormat>(initialFormat);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setBusy(true);
    setError(null);
    const result = await onExport(format, report);
    setBusy(false);
    if (result.ok) onDone();
    else setError(result.message ?? "Export failed. Please try again.");
  }

  return (
    <>
      <RadioGroup value={format} onValueChange={(v) => setFormat(v as ExportFormat)} className="gap-2">
        {FORMATS.map(({ value, label, hint, icon: Icon }) => (
          <Label
            key={value}
            htmlFor={`fmt-${value}`}
            className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 font-normal transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
          >
            <RadioGroupItem value={value} id={`fmt-${value}`} />
            <Icon className="h-4 w-4 text-primary" />
            <span>
              <span className="block text-sm font-medium">{label}</span>
              <span className="block text-xs text-muted-foreground">{hint}</span>
            </span>
          </Label>
        ))}
      </RadioGroup>

      {error && (
        <p role="alert" className="rounded-md border border-warning/50 bg-gold/25 px-3 py-2 text-sm text-warning-ink">
          {error}
        </p>
      )}

      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button onClick={submit} disabled={busy}>{busy ? "Exporting..." : "Export"}</Button>
      </DialogFooter>
    </>
  );
}
