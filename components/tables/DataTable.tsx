"use client";
import * as React from "react";
import { ColumnDef, flexRender, Row } from "@tanstack/react-table";

// See README.md for detailed documentation

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

import { ColumnVisibilityToggle } from "@/components/tables/ColumnVisibilityToggle";
import { cn } from "@/lib/utils";
import { PaginationControls } from "@/components/tables/PaginationControls.client";
import {
  useTableContext,
  TableProvider,
} from "@/components/tables/TableContext";

// -----------------------------------------------------------------------------
// 2. Componente utilitário <DataTable /> – adaptado do guia shadcn
// -----------------------------------------------------------------------------
export interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  children?: React.ReactNode;
  editingId?: number | string | null;
  onEdit?: (id: number | string) => void;
  onCancelEdit?: () => void;
  renderEditForm?: (row: Row<TData>) => React.ReactNode;
  showPagination?: boolean;
  showColumnToggle?: boolean;
  pageSize?: number;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  children,
  editingId,
  onEdit,
  onCancelEdit,
  renderEditForm,
  showPagination = true,
  showColumnToggle = true,
  pageSize = 10,
}: DataTableProps<TData, TValue>) {
  return (
    <TableProvider
      data={data}
      columns={columns}
      showPagination={showPagination}
      showColumnToggle={showColumnToggle}
      pageSize={pageSize}
    >
      <DataTableContent
        editingId={editingId}
        onEdit={onEdit}
        onCancelEdit={onCancelEdit}
        renderEditForm={renderEditForm}
      >
        {children}
      </DataTableContent>
    </TableProvider>
  );
}

function DataTableContent<TData, TValue>({
  children,
  editingId,
  onEdit,
  onCancelEdit,
  renderEditForm,
}: {
  children?: React.ReactNode;
  editingId?: number | string | null;
  onEdit?: (id: number | string) => void;
  onCancelEdit?: () => void;
  renderEditForm?: (row: Row<TData>) => React.ReactNode;
}) {
  const {
    table,
    data,
    columns,
    showPagination,
    showColumnToggle,
    pagination,
    columnVisibility,
  } = useTableContext<TData>();

  // Debug logs for troubleshooting table state
  // console.log("🔍 DataTable Debug:", {
  //   columnVisibility,
  //   visibleColumns: table.getVisibleLeafColumns().map((col) => col.id),
  //   allColumns: table.getAllColumns().map((col) => ({
  //     id: col.id,
  //     isVisible: col.getIsVisible(),
  //       canHide: col.getCanHide(),
  //       enableHiding: col.columnDef.enableHiding,
  //     })),
  //   });

  // Effect to cancel editing if the item being edited is no longer visible
  // This happens when pagination changes or filters are applied
  React.useEffect(() => {
    if (editingId && onCancelEdit) {
      const isEditingItemVisible = table
        .getRowModel()
        .rows.some((row) => (row.original as any).id === editingId);

      if (!isEditingItemVisible) {
        onCancelEdit();
      }
    }
  }, [data, editingId, onCancelEdit, table, pagination]);

  return (
    <div className="h-full flex flex-col items-start gap-2">
      <div className="flex justify-between items-center w-full">
        {showColumnToggle && (
          <ColumnVisibilityToggle
            key={`column-toggle-${JSON.stringify(columnVisibility)}`}
            trigger={
              <Button variant="outline" size="sm">
                Column
              </Button>
            }
            className="self-start w-fit"
          />
        )}
        {children}
      </div>

      {/* Main table container with dynamic key to force re-render on column visibility changes */}
      <div
        className="rounded-sm w-full flex-1 grow overflow-y-auto border"
        key={`table-container-${JSON.stringify(columnVisibility)}-${Date.now()}`}
      >
        <Table className="rounded-none">
          {/* Table header with dynamic key to force re-render on column visibility changes */}
          <TableHeader
            className="bg-gray-50"
            key={`header-${JSON.stringify(columnVisibility)}-${Date.now()}`}
          >
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={`${headerGroup.id}-visibility-${JSON.stringify(columnVisibility)}`}
                className="bg-alt"
              >
                {headerGroup.headers.map((header) => {
                  // Debug logs for troubleshooting header rendering
                  // console.log(`🔍 Rendering header ${header.column.id}:`, {
                  //   isVisible: header.column.getIsVisible(),
                  //   isPlaceholder: header.isPlaceholder,
                  // });

                  return (
                    <TableHead
                      key={`${header.id}-visibility-${JSON.stringify(columnVisibility)}`}
                      className="text-center"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          {/* Table body with dynamic key to force re-render on column visibility and pagination changes */}
          <TableBody
            key={`body-${JSON.stringify(columnVisibility)}-${Date.now()}-page-${pagination.pageIndex}`}
          >
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => {
                const rowId = (row.original as any).id;
                const isEditing =
                  editingId !== undefined && editingId === rowId;

                // Render edit form if this row is being edited
                if (isEditing && renderEditForm) {
                  return (
                    <TableRow key={row.id}>
                      <TableCell colSpan={columns.length} className="p-0">
                        {renderEditForm(row)}
                      </TableCell>
                    </TableRow>
                  );
                }

                // Render normal table row with dynamic key to force re-render on column visibility changes
                return (
                  <TableRow
                    key={`${row.id}-page-${pagination.pageIndex}-visibility-${JSON.stringify(columnVisibility)}`}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell, index) => {
                      // Debug logs for troubleshooting cell rendering
                      // console.log(`🔍 Rendering cell ${cell.column.id}:`, {
                      //   isVisible: cell.column.getIsVisible(),
                      //   columnId: cell.column.id,
                      //   enableHiding: cell.column.columnDef.enableHiding,
                      //   canHide: cell.column.getCanHide(),
                      // });

                      return (
                        <TableCell
                          key={`${cell.id}-visibility-${JSON.stringify(columnVisibility)}`}
                          className={cn("text-center")}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer: pagination controls */}
      {showPagination && <PaginationControls />}
    </div>
  );
}
