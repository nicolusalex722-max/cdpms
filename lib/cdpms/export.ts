import { sampleRows, percent } from "./report";
import type { ExportFormat, ExportResult, ReportRow } from "@/components/reports/types";

const HEADERS = [
  "NA",
  "Shughuli",
  "Lengo la mwaka",
  "Lengo la robo mwaka",
  "Utekelezaji lengo la robo mwaka",
  "% ya utekelezaji wa lengo la robo mwaka",
  "Utekelezaji kwa mwaka",
  "% ya utekelezaji kwa mwaka",
  "Maelezo",
];

const cell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

function downloadCsv(report: ReportRow) {
  // TODO: load the rows that belong to this report instead of the sample rows
  const lines = [
    HEADERS.map(cell).join(","),
    ...sampleRows.map((r, i) =>
      [
        i + 1, r.activity, r.annualTarget, r.quarterTarget, r.quarterActual,
        percent(r.quarterActual, r.quarterTarget), r.annualActual,
        percent(r.annualActual, r.annualTarget), r.remarks ?? "",
      ].map(cell).join(","),
    ),
  ];

  // BOM so Excel opens Swahili text correctly
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${report.name.replace(/[^\w]+/g, "-").toLowerCase()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportReport(format: ExportFormat, report: ReportRow): ExportResult {
  switch (format) {
    case "csv":
      downloadCsv(report);
      return { ok: true, message: "CSV downloaded." };

    case "print":
      window.print();
      return { ok: true };

    // PDF and Excel need a server route or a library (e.g. exceljs, react-pdf).
    // Wire them here and return { ok: true } when done.
    case "pdf":
    case "excel":
      return {
        ok: false,
        message: `${format === "pdf" ? "PDF" : "Excel"} export is not connected yet. Add it in lib/cdpms/export.ts.`,
      };
  }
}
