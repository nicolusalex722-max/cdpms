// components/performance/performance-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Download } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { PerformanceSummary } from "./performance-summary";
import { PerformanceChart } from "./performance-chart";
import { PerformanceProgress } from "./performance-progress";
import { PerformanceRanking } from "./performance-ranking";
import { PerformanceTable } from "./performance-table";
import { PerformanceFilter } from "./performance-filter";
import { PerformanceEmpty } from "./performance-empty";
import { downloadCsv } from "@/lib/cdpms/csv";
import {
  filterPerformance,
  isPerformanceFiltered,
  performanceRows,
} from "@/lib/cdpms/performance";
import { DEFAULT_PERFORMANCE_FILTERS, type PerformanceFilters } from "./types";

export function PerformancePage() {
  const router = useRouter();

  const rows = performanceRows; // TODO: replace with data from your API
  const [filters, setFilters] = useState<PerformanceFilters>(DEFAULT_PERFORMANCE_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const visible = useMemo(() => filterPerformance(rows, filters), [rows, filters]);
  const paginatedRows = useMemo(
    () => visible.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [visible, currentPage, pageSize],
  );
  const dirty = isPerformanceFiltered(filters);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  function exportCsv() {
    downloadCsv(
      "performance-fy-2025-2026.csv",
      ["Goal", "Annual target", "Completed", "Quarter", "Progress (%)", "Status", "Last updated"],
      visible.map((r) => [r.goal, r.annualTarget, r.completed, `Q${r.quarter}`, r.progress, r.status, r.updatedAt]),
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Performance"
        description="Monitor your quarterly and annual performance."
        actions={
          <Button variant="outline" onClick={exportCsv} disabled={visible.length === 0}>
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
        }
      />

      {rows.length === 0 ? (
        <PerformanceEmpty />
      ) : (
        <>
          <PerformanceSummary rows={rows} />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PerformanceChart />
            </div>
            <PerformanceProgress />
          </div>

          <PerformanceRanking />

          <section className="space-y-4">
            <h3 className="font-semibold">Goal Performance</h3>

            <PerformanceFilter
              value={filters}
              onChange={setFilters}
              onReset={() => setFilters(DEFAULT_PERFORMANCE_FILTERS)}
              dirty={dirty}
            />

            {paginatedRows.length === 0 ? (
              <PerformanceEmpty filtered onReset={() => setFilters(DEFAULT_PERFORMANCE_FILTERS)} />
            ) : (
              <>
                <PerformanceTable
                  rows={paginatedRows}
                  onView={(r) => router.push(`/goals/${r.id}`)}
                  onOpenReport={() => router.push("/reports")}
                />

                <DataTablePagination
                  totalCount={visible.length}
                  pageSize={pageSize}
                  currentPage={currentPage}
                  onPageChange={setCurrentPage}
                  onPageSizeChange={setPageSize}
                  recordLabel="goals"
                />
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
}
