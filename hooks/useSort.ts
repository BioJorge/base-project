"use client";
// src/hooks/useSort.ts

import { useState, useCallback, useMemo } from "react";

export type SortDirection = "asc" | "desc" | null;

export interface SortConfig<T> {
  field: keyof T;
  direction: SortDirection;
}

export interface UseSortOptions<T> {
  items: T[];
  initialSort?: SortConfig<T>;
  sortableFields?: (keyof T)[];
  defaultSortField?: keyof T;
  defaultSortDirection?: SortDirection;
}

export interface UseSortReturn<T> {
  sortedItems: T[];
  sortConfig: SortConfig<T> | null;
  sortField: keyof T | null;
  sortDirection: SortDirection;
  setSort: (field: keyof T) => void;
  updateSortConfig: (config: SortConfig<T>) => void;
  clearSort: () => void;
  isSortedBy: (field: keyof T) => boolean;
  getSortDirection: (field: keyof T) => SortDirection;
  getSortableFields: () => (keyof T)[];
}

/**
 * Hook genérico para ordenação de arrays com tipagem TypeScript
 *
 * @param options - Configurações do hook
 * @returns Objeto com dados ordenados e funções de controle
 */
export function useSort<T>({
  items,
  initialSort,
  sortableFields,
  defaultSortField,
  defaultSortDirection = "asc",
}: UseSortOptions<T>): UseSortReturn<T> {
  // Determinar campos ordenáveis
  const availableSortableFields = useMemo(() => {
    if (sortableFields) {
      return sortableFields;
    }

    // Se não especificado, usar todos os campos do primeiro item
    if (items.length > 0) {
      return Object.keys(items[0]) as (keyof T)[];
    }

    return [];
  }, [items, sortableFields]);

  // Estado da ordenação
  const [sortConfig, setSortConfig] = useState<SortConfig<T> | null>(() => {
    if (initialSort) {
      return initialSort;
    }

    if (
      defaultSortField &&
      availableSortableFields.includes(defaultSortField)
    ) {
      return {
        field: defaultSortField,
        direction: defaultSortDirection,
      };
    }

    return null;
  });

  // Função para comparar valores
  const compareValues = useCallback((a: any, b: any): number => {
    if (a === null || a === undefined) return 1;
    if (b === null || b === undefined) return -1;

    // Comparação de strings
    if (typeof a === "string" && typeof b === "string") {
      return a.localeCompare(b, "pt-BR", {
        numeric: true,
        sensitivity: "base",
      });
    }

    // Comparação de números
    if (typeof a === "number" && typeof b === "number") {
      return a - b;
    }

    // Comparação de datas
    if (a instanceof Date && b instanceof Date) {
      return a.getTime() - b.getTime();
    }

    // Comparação de strings de data (ISO format)
    if (
      typeof a === "string" &&
      typeof b === "string" &&
      /^\d{4}-\d{2}-\d{2}/.test(a) &&
      /^\d{4}-\d{2}-\d{2}/.test(b)
    ) {
      return new Date(a).getTime() - new Date(b).getTime();
    }

    // Fallback para string
    return String(a).localeCompare(String(b), "pt-BR", {
      numeric: true,
      sensitivity: "base",
    });
  }, []);

  // Aplicar ordenação
  const sortedItems = useMemo(() => {
    if (!sortConfig || !sortConfig.direction) {
      return items;
    }

    const { field, direction } = sortConfig;

    return [...items].sort((a, b) => {
      const aValue = a[field];
      const bValue = b[field];

      const comparison = compareValues(aValue, bValue);

      return direction === "asc" ? comparison : -comparison;
    });
  }, [items, sortConfig, compareValues]);

  // Definir ordenação por campo
  const setSort = useCallback(
    (field: keyof T) => {
      if (!availableSortableFields.includes(field)) {
        console.warn(`Field "${String(field)}" is not sortable`);
        return;
      }

      setSortConfig((prev) => {
        if (!prev || prev.field !== field) {
          // Novo campo: começar com asc
          return { field, direction: "asc" };
        }

        // Mesmo campo: alternar direção
        const newDirection =
          prev.direction === "asc"
            ? "desc"
            : prev.direction === "desc"
              ? null
              : "asc";

        return newDirection ? { field, direction: newDirection } : null;
      });
    },
    [availableSortableFields]
  );

  // Definir configuração completa de ordenação
  const updateSortConfig = useCallback(
    (config: SortConfig<T>) => {
      if (!availableSortableFields.includes(config.field)) {
        console.warn(`Field "${String(config.field)}" is not sortable`);
        return;
      }

      setSortConfig(config);
    },
    [availableSortableFields]
  );

  // Limpar ordenação
  const clearSort = useCallback(() => {
    setSortConfig(null);
  }, []);

  // Verificar se um campo está sendo usado para ordenação
  const isSortedBy = useCallback(
    (field: keyof T) => {
      return sortConfig?.field === field;
    },
    [sortConfig]
  );

  // Obter direção de ordenação de um campo
  const getSortDirection = useCallback(
    (field: keyof T) => {
      return sortConfig?.field === field ? sortConfig.direction : null;
    },
    [sortConfig]
  );

  // Obter campos ordenáveis
  const getSortableFields = useCallback(() => {
    return availableSortableFields;
  }, [availableSortableFields]);

  return {
    sortedItems,
    sortConfig,
    sortField: sortConfig?.field || null,
    sortDirection: sortConfig?.direction || null,
    setSort,
    updateSortConfig,
    clearSort,
    isSortedBy,
    getSortDirection,
    getSortableFields,
  };
}
