// components/reports/generate-dialog.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FISCAL_YEARS } from "@/components/planning/types";
import { REPORT_TYPES, type GenerateValues, type ReportType } from "./types";

interface GenerateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultType?: ReportType;
  onGenerate: (values: GenerateValues) => void;
}

export function GenerateDialog({ open, onOpenChange, defaultType = "Quarterly", onGenerate }: GenerateDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate Report</DialogTitle>
          <DialogDescription>Choose the report type and the period it covers.</DialogDescription>
        </DialogHeader>

        <GenerateBody
          defaultType={defaultType}
          onCancel={() => onOpenChange(false)}
          onSubmit={(v) => {
            onGenerate(v);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function GenerateBody({
  defaultType,
  onCancel,
  onSubmit,
}: {
  defaultType: ReportType;
  onCancel: () => void;
  onSubmit: (v: GenerateValues) => void;
}) {
  const [type, setType] = useState<ReportType>(defaultType);
  const [year, setYear] = useState<string>(FISCAL_YEARS[0]);
  const [quarter, setQuarter] = useState("2");

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ type, year, quarter: Number(quarter) as GenerateValues["quarter"] });
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="gen-type">Report type</Label>
        <Select value={type} onValueChange={(v) => setType(v as ReportType)}>
          <SelectTrigger id="gen-type" className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {REPORT_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="gen-year">Financial year</Label>
          <Select value={year} onValueChange={setYear}>
            <SelectTrigger id="gen-year" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              {FISCAL_YEARS.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="gen-quarter">Quarter</Label>
          <Select value={quarter} onValueChange={setQuarter} disabled={type === "Annual"}>
            <SelectTrigger id="gen-quarter" className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              {["1", "2", "3", "4"].map((n) => <SelectItem key={n} value={n}>Quarter {n}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Generate</Button>
      </DialogFooter>
    </form>
  );
}
