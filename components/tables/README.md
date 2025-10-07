# Tables Components - Enhanced DataTable with Column Visibility and Pagination

This directory contains a comprehensive table solution built with TanStack Table (React Table) that provides advanced features like column visibility management, pagination, and centralized state management.

## 🚀 Features

### 1. Column Visibility Management

- **Dynamic column hiding/showing** through `ColumnVisibilityToggle`
- **Real-time UI updates** when column visibility changes
- **Automatic state synchronization** across all table components
- **Requires `enableHiding: true`** in column definitions

### 2. React Re-rendering Solution

- **Dynamic keys** with `Date.now()` and `columnVisibility` state
- **Forces complete re-render** when column visibility changes
- **Ensures UI reflects state changes immediately**
- **Solves React reconciliation issues**

### 3. Pagination

- **Controlled pagination** with page size options
- **Maintains state** across page changes
- **Integrates seamlessly** with column visibility state
- **Navigation controls** with item count display

### 4. Centralized State Management

- **TableContext** eliminates prop drilling
- **Consistent state** across all table components
- **Type-safe** with full TypeScript support
- **Easy to use** with `useTableContext()` hook

## 📁 Components

### DataTable

The main table component that renders data with all features enabled.

**Key Implementation Details:**

- **Dynamic Keys**: Each table element has a key that includes:

  - `columnVisibility` state (JSON stringified)
  - `Date.now()` timestamp
  - Pagination state
  - Row/cell identifiers

- **Context Integration**: Uses TableContext for centralized state management

  - Avoids prop drilling
  - Ensures consistent state across all table components

- **Column Definitions**: Must include `enableHiding` property:
  - `enableHiding: true` - Column can be hidden/shown
  - `enableHiding: false` - Column always visible (e.g., Actions)

**Usage:**

```tsx
const columns: ColumnDef<DataType>[] = [
  {
    accessorKey: "name",
    header: "Name",
    enableHiding: true, // Required for visibility toggle
    cell: ({ row }) => <span>{row.original.name}</span>,
  },
];

<DataTable
  columns={columns}
  data={data}
  showColumnToggle={true}
  showPagination={true}
/>;
```

### ColumnVisibilityToggle

Dropdown menu component for toggling column visibility.

**Features:**

- **Dynamic Column Detection**: Automatically detects columns that can be hidden (`getCanHide()`)
- **Real-time State Sync**: Uses TableContext for centralized state management
- **User-friendly Interface**: Checkbox-style toggles with visual feedback

**Requirements:**

- Columns must have `enableHiding: true` in their definitions
- Table must be wrapped in TableProvider
- TanStack Table instance must be properly configured

**Usage:**

```tsx
<ColumnVisibilityToggle
  trigger={<Button variant="outline">Columns</Button>}
  className="self-start"
/>
```

### PaginationControls

Navigation controls for table pagination.

**Features:**

- **Navigation Controls**: Previous/Next page buttons with current page indicator
- **Item Count Display**: Shows current page range (e.g., "Showing 1-10 of 50")
- **State Integration**: Uses TableContext for centralized state management

**Calculations:**

- `from`: Starting item number for current page
- `to`: Ending item number for current page
- `totalFiltered`: Total number of items after filtering
- `pageCount`: Total number of pages

**Usage:**

```tsx
<PaginationControls />
```

### TableContext

Centralized state management for all table-related components.

**Features:**

- **Centralized State**: Pagination, column visibility, sorting, filtering, row selection
- **Table Instance Management**: Single TanStack Table instance shared across components
- **Context Provider**: TableProvider component for easy setup

**State Properties:**

- `pagination`: { pageIndex, pageSize } - Current page and items per page
- `columnVisibility`: Record<string, boolean> - Column visibility state
- `sorting`: SortingState[] - Current sorting configuration
- `columnFilters`: ColumnFiltersState[] - Current filter configuration
- `rowSelection`: Record<string, boolean> - Selected rows state

**Usage:**

```tsx
// Wrap your table with the provider
<TableProvider
  data={data}
  columns={columns}
  showPagination={true}
  showColumnToggle={true}
>
  <DataTable />
  <PaginationControls />
  <ColumnVisibilityToggle />
</TableProvider>
```

## 🔧 Technical Solution

### The Re-rendering Problem

The main challenge was that React wasn't re-rendering table components when column visibility state changed, even though the state was updating correctly.

### The Solution

We implemented **dynamic keys** that include:

1. **`columnVisibility` state** (JSON stringified)
2. **`Date.now()` timestamp** to force re-render
3. **Pagination state** for page-specific keys
4. **Row/cell identifiers** for unique keys

### Key Implementation

```tsx
// Container with dynamic key
<div key={`table-container-${JSON.stringify(columnVisibility)}-${Date.now()}`}>

// Header with dynamic key
<TableHeader key={`header-${JSON.stringify(columnVisibility)}-${Date.now()}`}>

// Body with dynamic key
<TableBody key={`body-${JSON.stringify(columnVisibility)}-${Date.now()}-page-${pagination.pageIndex}`}>

// Rows with dynamic key
<TableRow key={`${row.id}-page-${pagination.pageIndex}-visibility-${JSON.stringify(columnVisibility)}`}>

// Cells with dynamic key
<TableCell key={`${cell.id}-visibility-${JSON.stringify(columnVisibility)}`}>
```

## 🎯 Benefits

1. **No Prop Drilling**: Centralized state management via Context
2. **Real-time Updates**: UI immediately reflects state changes
3. **Type Safety**: Full TypeScript support
4. **Reusable**: Works with any TanStack Table setup
5. **Maintainable**: Clean separation of concerns
6. **Performance**: Efficient re-rendering only when needed

## 🚀 Getting Started

1. **Define columns** with `enableHiding: true`:

```tsx
const columns: ColumnDef<DataType>[] = [
  {
    accessorKey: "name",
    header: "Name",
    enableHiding: true,
    cell: ({ row }) => <span>{row.original.name}</span>,
  },
];
```

2. **Wrap with TableProvider**:

```tsx
<TableProvider
  data={data}
  columns={columns}
  showPagination={true}
  showColumnToggle={true}
>
  <DataTable />
</TableProvider>
```

3. **Use the components**:

```tsx
<DataTable
  columns={columns}
  data={data}
  showColumnToggle={true}
  showPagination={true}
/>
```

## 🔍 Debugging

If you need to debug table state, uncomment the debug logs in the components:

```tsx
// In DataTable.tsx
console.log("🔍 DataTable Debug:", {
  columnVisibility,
  visibleColumns: table.getVisibleLeafColumns().map((col) => col.id),
  allColumns: table.getAllColumns().map((col) => ({
    id: col.id,
    isVisible: col.getIsVisible(),
    canHide: col.getCanHide(),
    enableHiding: col.columnDef.enableHiding,
  })),
});

// In ColumnVisibilityToggle.tsx
console.log("🔍 ColumnVisibilityToggle Debug:", {
  columnVisibility,
  columns: columns.map((col) => ({
    id: col.id,
    isVisible: col.getIsVisible(),
    canHide: col.getCanHide(),
  })),
});
```

## 📝 Notes

- **Column Definitions**: Always include `enableHiding: true` for columns that should be toggleable
- **Actions Column**: Set `enableHiding: false` for columns that should always be visible
- **Performance**: The dynamic keys solution ensures optimal re-rendering
- **State Persistence**: Column visibility state is maintained across pagination changes
