"use client";
import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  Table as ReactTableInstance,
} from "@tanstack/react-table";

// See README.md for detailed documentation

interface TableContextState<TData> {
  table: ReactTableInstance<TData>;
  data: TData[];
  columns: ColumnDef<TData, any>[];
  showPagination: boolean;
  showColumnToggle: boolean;
}

interface TableContextValue<TData> extends TableContextState<TData> {
  // Estados
  sorting: SortingState;
  columnFilters: ColumnFiltersState;
  columnVisibility: VisibilityState;
  rowSelection: Record<string, boolean>;
  pagination: { pageIndex: number; pageSize: number };

  // Setters
  setSorting: React.Dispatch<React.SetStateAction<SortingState>>;
  setColumnFilters: React.Dispatch<React.SetStateAction<ColumnFiltersState>>;
  setColumnVisibility: React.Dispatch<React.SetStateAction<VisibilityState>>;
  setRowSelection: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  setPagination: React.Dispatch<
    React.SetStateAction<{ pageIndex: number; pageSize: number }>
  >;
}

const TableContext = React.createContext<TableContextValue<any> | null>(null);

// -----------------------------------------------------------------------------
// Provider do contexto
// -----------------------------------------------------------------------------

interface TableProviderProps<TData> {
  children: React.ReactNode;
  data: TData[];
  columns: ColumnDef<TData, any>[];
  showPagination?: boolean;
  showColumnToggle?: boolean;
  pageSize?: number;
}

export function TableProvider<TData>({
  children,
  data,
  columns,
  showPagination = true,
  showColumnToggle = true,
  pageSize = 10,
}: TableProviderProps<TData>) {
  // Estados controlados pelo TanStack Table
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState<
    Record<string, boolean>
  >({});
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize,
  });

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    ...(showPagination && { getPaginationRowModel: getPaginationRowModel() }),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      ...(showPagination && { pagination }),
    },
  });

  const contextValue: TableContextValue<TData> = {
    table,
    data,
    columns,
    showPagination,
    showColumnToggle,
    sorting,
    columnFilters,
    columnVisibility,
    rowSelection,
    pagination,
    setSorting,
    setColumnFilters,
    setColumnVisibility,
    setRowSelection,
    setPagination,
  };

  return (
    <TableContext.Provider value={contextValue}>
      {children}
    </TableContext.Provider>
  );
}

// -----------------------------------------------------------------------------
// Hook para usar o contexto
// -----------------------------------------------------------------------------

export function useTableContext<TData>(): TableContextValue<TData> {
  const context = React.useContext(TableContext);
  if (!context) {
    throw new Error("useTableContext must be used within a TableProvider");
  }
  return context as TableContextValue<TData>;
}
