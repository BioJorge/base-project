// See README.md for detailed documentation
import { ReactNode } from "react";
import { ClassValue } from "clsx";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTableContext } from "@/components/tables/TableContext";

export type ColumnVisibilityToggleProps<TData> = {
  trigger: ReactNode;
  className?: ClassValue[] | string;
};

export function ColumnVisibilityToggle<TData>({
  trigger,
  className,
}: ColumnVisibilityToggleProps<TData>) {
  const { table, columnVisibility } = useTableContext<TData>();
  const columns = table.getAllColumns().filter((column) => column.getCanHide());

  // Debug logs for troubleshooting column visibility state
  // console.log("🔍 ColumnVisibilityToggle Debug:", {
  //   columnVisibility,
  //   columns: columns.map((col) => ({
  //     id: col.id,
  //     isVisible: col.getIsVisible(),
  //     canHide: col.getCanHide(),
  //   })),
  // });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className={cn("", className)}
        key={`column-visibility-${JSON.stringify(columnVisibility)}`}
      >
        {columns.map((column) => {
          const isVisible = column.getIsVisible();

          return (
            <DropdownMenuCheckboxItem
              key={`${column.id}-${isVisible}`}
              className="capitalize"
              checked={isVisible}
              onCheckedChange={(value) => column.toggleVisibility(!!value)}
            >
              {column.id}
            </DropdownMenuCheckboxItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
