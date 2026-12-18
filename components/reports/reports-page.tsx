// components/reports/reports-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Plus, X } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { ReportsSummary } from "./reports-summary";
import { ReportCard } from "./report-card";
import { ReportFilter } from "./report-filter";
import { ReportTable } from "./report-table";
import { ReportPreviewDialog } from "./report-preview";
import { ReportHistory } from "./report-history";
import { ExportDialog } from "./export-dialog";
import { GenerateDialog } from "./generate-dialog";
import { EmptyReports } from "./empty-reports";
import {
  REPORT_CATEGORIES,
  createReport,
  filterReports,
  isReportFiltered,
  reportHistory,
  reportName,
  reportRows,
} from "@/lib/cdpms/reports";
import { exportReport } from "@/lib/cdpms/export";
import {
  DEFAULT_REPORT_FILTERS,
  type ExportFormat,
  type GenerateValues,
  type ReportFilters,
  type ReportHistoryItem,
  type ReportRow,
  type ReportType,
} from "./types";

export function ReportsPage() {
  // TODO: replace local state with your API / server actions
  const [reports, setReports] = useState<ReportRow[]>(reportRows);
  const [history, setHistory] = useState<ReportHistoryItem[]>(reportHistory);
  const [filters, setFilters] = useState<ReportFilters>(DEFAULT_REPORT_FILTERS);

  const [generate, setGenerate] = useState<{ open: boolean; type: ReportType }>({ open: false, type: "Quarterly" });
  const [previewing, setPreviewing] = useState<ReportRow | null>(null);
  const [exporting, setExporting] = useState<{ report: ReportRow; format: ExportFormat } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const visible = useMemo(() => filterReports(reports, filters), [reports, filters]);
  const paginatedReports = useMemo(
    () => visible.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [visible, currentPage, pageSize],
  );
  const dirty = isReportFiltered(filters);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const openGenerate = (type: ReportType = "Quarterly") => setGenerate({ open: true, type });

  function handleGenerate(values: GenerateValues) {
    const name = reportName(values);
    const existing = reports.find((r) => r.name === name && r.status !== "Archived");
    if (existing) {
      setNotice(`"${name}" already exists. Showing it for review.`);
      setPreviewing(existing);
      return;
    }
    const { row, entry } = createReport(values);
    setReports((prev) => [row, ...prev]);
    setHistory((prev) => [entry, ...prev]);
    setNotice(`"${row.name}" was generated.`);
  }

  function handleArchive(report: ReportRow) {
    setReports((prev) => prev.map((r) => (r.id === report.id ? { ...r, status: "Archived" } : r)));
    setNotice(`"${report.name}" was archived.`);
  }

  async function handleExport(format: ExportFormat, report: ReportRow) {
    const result = exportReport(format, report);
    if (result.ok && result.message) setNotice(result.message);
    return result;
  }

  const latestOf = (type: ReportType) => reports.find((r) => r.type === type && r.status !== "Archived");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Generate, preview and manage quarterly and annual reports."
        actions={
          <Button onClick={() => openGenerate()}>
            <Plus className="mr-2 h-4 w-4" /> Generate Report
          </Button>
        }
      />

      {notice && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm text-foreground"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
          <span className="flex-1">{notice}</span>
          <Button variant="ghost" size="icon" className="h-6 w-6" aria-label="Dismiss" onClick={() => setNotice(null)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      <ReportsSummary reports={reports} />

      <section aria-label="Report types" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {REPORT_CATEGORIES.map((c) => {
          const latest = latestOf(c.type);
          return (
            <ReportCard
              key={c.type}
              title={c.title}
              description={c.description}
              icon={c.icon}
              count={reports.filter((r) => r.type === c.type && r.status !== "Archived").length}
              onGenerate={() => openGenerate(c.type)}
              onPreview={() => latest && setPreviewing(latest)}
              previewDisabled={!latest}
            />
          );
        })}
      </section>

      <ReportFilter
        value={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_REPORT_FILTERS)}
        dirty={dirty}
      />

      {paginatedReports.length === 0 ? (
        <EmptyReports
          filtered={reports.length > 0 && dirty}
          onGenerate={() => openGenerate()}
          onReset={() => setFilters(DEFAULT_REPORT_FILTERS)}
        />
      ) : (
        <>
          <ReportTable
            reports={paginatedReports}
            onPreview={setPreviewing}
            onExport={(report, format) => setExporting({ report, format })}
            onArchive={handleArchive}
          />

          <DataTablePagination
            totalCount={visible.length}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            recordLabel="reports"
          />
        </>
      )}

      <ReportHistory items={history} />

      <GenerateDialog
        key={generate.type}
        open={generate.open}
        onOpenChange={(open) => setGenerate((g) => ({ ...g, open }))}
        defaultType={generate.type}
        onGenerate={handleGenerate}
      />

      <ReportPreviewDialog
        report={previewing}
        onOpenChange={(open) => !open && setPreviewing(null)}
        onExport={(report) => {
          setPreviewing(null);
          setExporting({ report, format: "pdf" });
        }}
      />

      <ExportDialog
        open={!!exporting}
        onOpenChange={(open) => !open && setExporting(null)}
        report={exporting?.report ?? null}
        initialFormat={exporting?.format}
        onExport={handleExport}
      />
    </div>
  );
}
