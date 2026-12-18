// components/shared/use-pagination.ts
"use client";

import { useCallback, useMemo, useState } from "react";

/**
 * Client-side paging for a list that is already in memory.
 *
 *   const { pageItems, paginationProps } = usePagination(filtered, 10);
 *   ...render pageItems in the table...
 *   <DataTablePagination {...paginationProps} recordLabel="users" />
 */
export function usePagination<T>(items: T[], initialPageSize = 10) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(initialPageSize);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  // If the list shrank, show the last page that still exists
  const safePage = Math.min(page, totalPages);

  const pageItems = useMemo(
    () => items.slice((safePage - 1) * pageSize, safePage * pageSize),
    [items, safePage, pageSize],
  );

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(size);
    setPage(1);
  }, []);

  const resetPage = useCallback(() => setPage(1), []);

  return {
    page: safePage,
    pageSize,
    pageItems,
    totalCount: items.length,
    setPage,
    setPageSize,
    /** Call when a search or filter changes, so the user starts at page 1 */
    resetPage,
    /** Spread straight onto <DataTablePagination /> */
    paginationProps: {
      totalCount: items.length,
      pageSize,
      currentPage: safePage,
      onPageChange: setPage,
      onPageSizeChange: setPageSize,
    },
  };
}
