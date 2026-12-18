// components/reports/report-preview.tsx

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Meter } from "@/components/dashboard/meter";
import { QuarterlyReportTable } from "@/components/dashboard/quarterly-report-table";
import { fomuRows, quarterNumber } from "@/lib/cdpms/fomu";
import { summarize, TONE_TEXT, toneOf } from "@/lib/cdpms/report";
import { summarizeGoals, sampleGoals } from "@/lib/cdpms/goals";
import { currentUser } from "@/lib/cdpms/user";
import { reportPeriod } from "@/lib/cdpms/reports";
import { cn } from "@/lib/utils";
import { ReportStatusBadge } from "@/components/reports/report-status";
import type { ReportRow } from "@/components/reports/types";

export function ReportPreview({ report }: { report: ReportRow }) {
  // TODO: load the figures that belong to this report
  const rows = fomuRows(quarterNumber(report.quarter));
  const s = summarize(rows);
  const g = summarizeGoals(sampleGoals);
  const { from, to } = reportPeriod(report.year, report.quarter);
  const rate = report.type === "Annual" ? s.annualRate : s.quarterRate;

  return (
    <div className="space-y-5 text-sm">
      <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
        <Meta label="Officer" value={currentUser.name} />
        <Meta label="Department" value="Community Development" />
        <Meta label="Period" value={`${from} to ${to}`} />
        <Meta label="Financial year" value={report.year} />
      </dl>

      <Separator />

      <div className="grid gap-4 sm:grid-cols-3">
        <Kpi label="Goals tracked" value={String(g.annual)} note={`${g.completed} completed, ${g.overdue} overdue`} />
        <div className="rounded-lg border p-4">
          <p className="text-xs text-muted-foreground">Average completion</p>
          <p className={cn("mt-1 text-2xl font-bold tabular-nums", TONE_TEXT[toneOf(rate)])}>{rate}%</p>
          <Meter value={rate} className="mt-2" />
        </div>
        <Kpi label="Targets met" value={`${s.met} / ${s.count}`} note="Activities at 100% this quarter" />
      </div>

      {report.type === "Quarterly" ? (
        <QuarterlyReportTable
          rows={rows}
          fiscalYear={report.year}
          from={from}
          to={to}
          station="Halmashauri ya Jiji la Mbeya"
          officer={{ name: currentUser.name, title: "Afisa Maendeleo ya Jamii" }}
        />
      ) : (
        <div className="space-y-3">
          <Section title="Summary">Overall performance for {report.year} is tracked against the annual plan.</Section>
          <Section title="Goals">{g.annual} goals tracked, {g.completed} completed.</Section>
          <Section title="Remarks">Continue momentum into the next quarter.</Section>
        </div>
      )}
    </div>
  );
}

export function ReportPreviewDialog({
  report,
  onOpenChange,
  onExport,
}: {
  report: ReportRow | null;
  onOpenChange: (open: boolean) => void;
  onExport: (report: ReportRow) => void;
}) {
  return (
    <Dialog open={!!report} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-5xl">
        {report && (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-3 pr-8">
                <DialogTitle>{report.name}</DialogTitle>
                <ReportStatusBadge status={report.status} />
              </div>
              <DialogDescription>Preview generated on {report.generatedDate}.</DialogDescription>
            </DialogHeader>

            <ReportPreview report={report} />

            <div className="flex justify-end">
              <Button onClick={() => onExport(report)}>
                <Download className="mr-2 h-4 w-4" /> Export
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function Kpi({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
      <p className="mt-2 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-medium">{title}</p>
      <p className="text-muted-foreground">{children}</p>
    </div>
  );
}
