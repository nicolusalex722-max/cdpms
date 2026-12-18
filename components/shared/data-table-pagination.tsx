// components/shared/data-table-pagination.tsx
"use client";

import { useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const DEFAULT_PAGE_SIZES = [10, 20, 50, 100];

export interface DataTablePaginationProps {
  /** Total number of records available */
  totalCount: number;
  /** Current page size */
  pageSize: number;
  /** Current page (1-based) */
  currentPage: number;
  /** Called when the user changes page */
  onPageChange: (page: number) => void;
  /** Called when the user changes page size. The component also returns to page 1. */
  onPageSizeChange: (size: number) => void;
  /** Plural noun for the count text, e.g. "users" */
  recordLabel?: string;
  /** Singular noun, used when there is exactly one record, e.g. "user" */
  recordLabelSingular?: string;
  /** Whether to show the rows-per-page selector */
  showPageSizeSelector?: boolean;
  /** Choices in the rows-per-page selector */
  pageSizeOptions?: number[];
  /** Render nothing when every record already fits on the smallest page size */
  hideOnSinglePage?: boolean;
  className?: string;
}

/**
 * The page numbers to show, always at most 7 slots so the control never jumps in width:
 *   1 2 3 4 5 … 20   |   1 … 8 9 10 … 20   |   1 … 16 17 18 19 20
 */
export function getPageItems(current: number, total: number): (number | "start-ellipsis" | "end-ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  if (current <= 4) return [1, 2, 3, 4, 5, "end-ellipsis", total];
  if (current >= total - 3) return [1, "start-ellipsis", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "start-ellipsis", current - 1, current, current + 1, "end-ellipsis", total];
}

export function DataTablePagination({
  totalCount,
  pageSize,
  currentPage,
  onPageChange,
  onPageSizeChange,
  recordLabel = "records",
  recordLabelSingular,
  showPageSizeSelector = true,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  hideOnSinglePage = false,
  className,
}: DataTablePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  // Never display a page that does not exist (e.g. after a filter or a delete shrinks the list)
  const page = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage !== page) onPageChange(page);
  }, [currentPage, page, onPageChange]);

  const startIndex = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIndex = Math.min(page * pageSize, totalCount);

  const items = useMemo(() => getPageItems(page, totalPages), [page, totalPages]);

  // Keep the current size selectable even when it is not one of the standard options
  const sizes = useMemo(
    () => Array.from(new Set([...pageSizeOptions, pageSize])).sort((a, b) => a - b),
    [pageSizeOptions, pageSize],
  );

  if (hideOnSinglePage && totalCount <= Math.min(...sizes)) return null;

  const noun = totalCount === 1 && recordLabelSingular ? recordLabelSingular : recordLabel;
  const isFirst = page === 1;
  const isLast = page === totalPages;

  function changeSize(value: string) {
    onPageSizeChange(Number(value));
    // A new page size makes the old page number meaningless
    if (page !== 1) onPageChange(1);
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex flex-col items-start gap-3 text-sm sm:flex-row sm:items-center sm:gap-6">
        {/* Announced to screen readers whenever the page changes */}
        <p className="text-muted-foreground" aria-live="polite">
          {totalCount === 0 ? (
            <>No {recordLabel}</>
          ) : (
            <>
              Showing <span className="font-medium text-foreground tabular-nums">{startIndex}</span> to{" "}
              <span className="font-medium text-foreground tabular-nums">{endIndex}</span> of{" "}
              <span className="font-medium text-foreground tabular-nums">{totalCount}</span> {noun}
            </>
          )}
        </p>

        {showPageSizeSelector && (
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground" aria-hidden>Rows per page</span>
            <Select value={String(pageSize)} onValueChange={changeSize}>
              <SelectTrigger aria-label="Rows per page" className="h-8 w-19">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sizes.map((size) => (
                  <SelectItem key={size} value={String(size)}>{size}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      <nav aria-label="Pagination" className="flex items-center justify-between gap-1 sm:justify-end">
        <Button
          variant="outline"
          size="sm"
          disabled={isFirst}
          onClick={() => onPageChange(page - 1)}
          aria-label="Go to previous page"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        {/* Small screens: "Page 2 of 7" instead of a row of numbers */}
        <span className="px-3 text-sm text-muted-foreground sm:hidden" aria-live="polite">
          Page <span className="font-medium text-foreground tabular-nums">{page}</span> of{" "}
          <span className="tabular-nums">{totalPages}</span>
        </span>

        <ul className="hidden items-center gap-1 sm:flex">
          {items.map((item) =>
            typeof item === "string" ? (
              <li key={item} aria-hidden className="flex h-8 w-8 items-center justify-center text-muted-foreground">
                &hellip;
              </li>
            ) : (
              <li key={item}>
                <Button
                  variant={item === page ? "default" : "outline"}
                  size="sm"
                  className="h-8 min-w-8 px-2 tabular-nums"
                  aria-label={`Go to page ${item}`}
                  aria-current={item === page ? "page" : undefined}
                  onClick={() => item !== page && onPageChange(item)}
                >
                  {item}
                </Button>
              </li>
            ),
          )}
        </ul>

        <Button
          variant="outline"
          size="sm"
          disabled={isLast}
          onClick={() => onPageChange(page + 1)}
          aria-label="Go to next page"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Button>
      </nav>
    </div>
  );
}
