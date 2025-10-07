"use client";
// src/components/SortableHeader.tsx
import { ArrowUpDown, MoveUp, MoveDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { SortDirection } from "@/hooks/useSort";
import { Button } from "./ui/button";

interface SortableHeaderProps<T> {
  field: keyof T;
  sortDirection: SortDirection;
  isSorted: boolean;
  onSort: (field: keyof T) => void;
  className?: string;
  disabled?: boolean;
  showIcon?: boolean;
  iconPosition?: "left" | "right";
  label: string;
  variant?: "default" | "table";
}

/**
 * Componente headless para cabeçalhos ordenáveis
 *
 * @param field - Campo que será usado para ordenação
 * @param children - Conteúdo do cabeçalho (texto, etc.)
 * @param sortDirection - Direção atual da ordenação
 * @param isSorted - Se o campo está sendo usado para ordenação
 * @param onSort - Função chamada quando clicado
 * @param className - Classes CSS adicionais
 * @param disabled - Se o cabeçalho está desabilitado
 * @param showIcon - Se deve mostrar o ícone de ordenação
 * @param iconPosition - Posição do ícone (esquerda ou direita)
 */
export default function SortableHeader<T>({
  field,
  sortDirection,
  isSorted,
  onSort,
  className,
  disabled = false,
  showIcon = true,
  iconPosition = "right",
  label,
  variant = "default",
}: SortableHeaderProps<T>) {
  const handleClick = () => {
    if (!disabled) {
      onSort(field);
    }
  };

  const getSortIcon = () => {
    if (!showIcon) return null;

    if (isSorted) {
      return sortDirection === "asc" ? (
        <MoveUp className="w-4 h-4" />
      ) : sortDirection === "desc" ? (
        <MoveDown className="w-4 h-4" />
      ) : null;
    }

    return <ArrowUpDown className="w-4 h-4 opacity-50" />;
  };

  const iconElement = getSortIcon();

  return (
    <Button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        " px-3 py-1 border rounded-md bg-gray-50 hover:bg-gray-100",
        "border hover:border-primary text-foreground hover:text-primary",
        isSorted && "text-primary",
        variant === "table"
          ? "border-transparent shadow-none"
          : "border-gray-200",
        className
      )}
      variant="secondary"
      size="sm"
    >
      {iconPosition === "left" && iconElement}
      <span className="flex-1">{label}</span>
      {iconPosition === "right" && iconElement}
    </Button>
  );
}

// Hook para facilitar o uso em componentes
export function useSortableHeader<T>(
  field: keyof T,
  sortDirection: SortDirection,
  isSorted: boolean,
  onSort: (field: keyof T) => void
) {
  return {
    field,
    sortDirection,
    isSorted,
    onSort,
    props: {
      field,
      sortDirection,
      isSorted,
      onSort,
    },
  };
}
