"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { useTableContext } from "@/components/tables/TableContext";

// See README.md for detailed documentation

export function PaginationControls<TData>() {
  const { table, pagination } = useTableContext<TData>();
  const pageCount = table.getPageCount();

  // Calculate current page item range
  const totalFiltered = table.getFilteredRowModel().rows.length;
  const { pageIndex = 0, pageSize = 10 } = pagination;

  const from = totalFiltered === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min(totalFiltered, (pageIndex + 1) * pageSize);

  return (
    <div className=" flex items-center justify-between gap-2 w-full px-5">
      {/* "Showing X–Y of Z" text */}
      <span className="text-sm text-muted-foreground">
        {totalFiltered === 0
          ? "No result"
          : `Showing ${from}–${to} of ${totalFiltered}`}
      </span>

      {/* Navigation buttons */}
      <div className="flex gap-2 items-center">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <span className="text-sm px-2 font-semibold">
          <span className="text-primary">{pageIndex + 1}</span>
          <span> / </span>
          <span>{pageCount}</span>
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
