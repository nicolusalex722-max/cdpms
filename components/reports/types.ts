// components/reports/types.ts

export type ReportType = "Quarterly" | "Annual" | "Performance" | "Department";
export type ReportStatus = "Completed" | "Pending" | "Archived";
export type ExportFormat = "pdf" | "excel" | "print" | "csv";

export const REPORT_TYPES: ReportType[] = ["Quarterly", "Annual", "Performance", "Department"];
export const REPORT_STATUSES: ReportStatus[] = ["Completed", "Pending", "Archived"];

export interface ReportRow {
  id: string;
  name: string;
  type: ReportType;
  /** "Q1"–"Q4", or "Annual" for annual reports */
  quarter: string;
  /** Financial year, e.g. "2025/2026" */
  year: string;
  generatedBy: string;
  generatedDate: string;
  status: ReportStatus;
}

export interface ReportHistoryItem {
  id: string;
  name: string;
  generatedBy: string;
  date: string;
  status: ReportStatus;
}

export interface ReportFilters {
  query: string;
  type: ReportType | "all";
  year: string | "all";
  quarter: "all" | "1" | "2" | "3" | "4";
  status: ReportStatus | "all";
}

export const DEFAULT_REPORT_FILTERS: ReportFilters = {
  query: "",
  type: "all",
  year: "all",
  quarter: "all",
  status: "all",
};

export interface GenerateValues {
  type: ReportType;
  year: string;
  quarter: 1 | 2 | 3 | 4;
}

export interface ExportResult {
  ok: boolean;
  message?: string;
}
