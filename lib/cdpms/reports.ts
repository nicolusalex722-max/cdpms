import { Building2, CalendarRange, ChartColumn, FileText, type LucideIcon } from "lucide-react";
import { currentUser } from "./user";
import {
  DEFAULT_REPORT_FILTERS,
  type GenerateValues,
  type ReportFilters,
  type ReportHistoryItem,
  type ReportRow,
  type ReportType,
} from "@/components/reports/types";

export const REPORT_CATEGORIES: {
  type: ReportType;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  { type: "Quarterly", title: "Quarterly Report", description: "Fomu Na. 3: quarterly targets against actual implementation.", icon: FileText },
  { type: "Annual", title: "Annual Report", description: "Full financial-year performance summary.", icon: CalendarRange },
  { type: "Performance", title: "Performance Report", description: "Officer performance against assigned goals.", icon: ChartColumn },
  { type: "Department", title: "Department Report", description: "Department-level consolidated results.", icon: Building2 },
];

export function summarizeReports(rows: ReportRow[]) {
  const live = rows.filter((r) => r.status !== "Archived");
  return {
    quarterly: live.filter((r) => r.type === "Quarterly").length,
    annual: live.filter((r) => r.type === "Annual").length,
    pending: rows.filter((r) => r.status === "Pending").length,
    archived: rows.filter((r) => r.status === "Archived").length,
  };
}

export const isReportFiltered = (f: ReportFilters) =>
  (Object.keys(DEFAULT_REPORT_FILTERS) as (keyof ReportFilters)[]).some(
    (k) => f[k] !== DEFAULT_REPORT_FILTERS[k],
  );

export function filterReports(rows: ReportRow[], f: ReportFilters) {
  const q = f.query.trim().toLowerCase();
  return rows.filter(
    (r) =>
      (!q || r.name.toLowerCase().includes(q) || r.generatedBy.toLowerCase().includes(q)) &&
      (f.type === "all" || r.type === f.type) &&
      (f.year === "all" || r.year === f.year) &&
      (f.quarter === "all" || r.quarter === `Q${f.quarter}`) &&
      (f.status === "all" || r.status === f.status),
  );
}

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export const reportName = ({ type, year, quarter }: GenerateValues) =>
  type === "Annual" ? `Annual Report ${year}` : `${type} Report Q${quarter} ${year}`;

export function createReport(v: GenerateValues): { row: ReportRow; entry: ReportHistoryItem } {
  const id = crypto.randomUUID();
  const date = today();
  const row: ReportRow = {
    id,
    name: reportName(v),
    type: v.type,
    quarter: v.type === "Annual" ? "Annual" : `Q${v.quarter}`,
    year: v.year,
    generatedBy: currentUser.shortName,
    generatedDate: date,
    status: "Completed",
  };
  return { row, entry: { id, name: row.name, generatedBy: row.generatedBy, date, status: row.status } };
}

/** Financial year runs July–June: Q1 Jul–Sep, Q2 Oct–Dec, Q3 Jan–Mar, Q4 Apr–Jun. */
export function reportPeriod(year: string, quarter: string) {
  const [y1, y2] = year.split("/").map(Number);
  const ranges: Record<string, [string, string]> = {
    Q1: [`01/07/${y1}`, `30/09/${y1}`],
    Q2: [`01/10/${y1}`, `31/12/${y1}`],
    Q3: [`01/01/${y2}`, `31/03/${y2}`],
    Q4: [`01/04/${y2}`, `30/06/${y2}`],
    Annual: [`01/07/${y1}`, `30/06/${y2}`],
  };
  const [from, to] = ranges[quarter] ?? ranges.Annual;
  return { from, to };
}

const row = (
  id: string, name: string, type: ReportType, quarter: string, year: string,
  generatedDate: string, status: ReportRow["status"],
): ReportRow => ({ id, name, type, quarter, year, generatedBy: "Nicolaus", generatedDate, status });

/** Sample data — replace with API / database results. */
export const reportRows: ReportRow[] = [
  row("r1", "Quarterly Report Q2 2025/2026", "Quarterly", "Q2", "2025/2026", "08 Dec 2025", "Pending"),
  row("r2", "Quarterly Report Q1 2025/2026", "Quarterly", "Q1", "2025/2026", "12 Oct 2025", "Completed"),
  row("r3", "Performance Report Q1 2025/2026", "Performance", "Q1", "2025/2026", "14 Oct 2025", "Completed"),
  row("r4", "Department Report Q1 2025/2026", "Department", "Q1", "2025/2026", "15 Oct 2025", "Completed"),
  row("r5", "Annual Report 2024/2025", "Annual", "Annual", "2024/2025", "18 Jul 2025", "Completed"),
  row("r6", "Quarterly Report Q4 2024/2025", "Quarterly", "Q4", "2024/2025", "10 Jul 2025", "Archived"),
  row("r7", "Quarterly Report Q3 2024/2025", "Quarterly", "Q3", "2024/2025", "09 Apr 2025", "Archived"),
];

export const reportHistory: ReportHistoryItem[] = reportRows
  .slice(0, 4)
  .map((r) => ({ id: r.id, name: r.name, generatedBy: r.generatedBy, date: r.generatedDate, status: r.status }));
