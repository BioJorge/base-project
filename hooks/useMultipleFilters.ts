"use client";
// src/hooks/useMultipleFilters.ts

import { useState, useCallback, useMemo } from "react";

// Tipos para diferentes tipos de filtros
export type FilterType = "text" | "date" | "number" | "select" | "custom";

export interface BaseFilter {
  id: string;
  type: FilterType;
  active: boolean;
}

export interface TextFilter extends BaseFilter {
  type: "text";
  value: string;
  extractors: Array<(item: any) => string | undefined>;
}

export interface DateFilter extends BaseFilter {
  type: "date";
  value: string; // ISO date string
  field: string; // campo da data no objeto
  range?: "exact" | "after" | "before" | "between";
}

export interface NumberFilter extends BaseFilter {
  type: "number";
  value: number;
  field: string;
  operator: "eq" | "gt" | "lt" | "gte" | "lte";
}

export interface SelectFilter extends BaseFilter {
  type: "select";
  value: string | string[];
  field: string;
  multiple?: boolean;
}

export interface CustomFilter extends BaseFilter {
  type: "custom";
  value: any;
  filterFn: (item: any, value: any) => boolean;
}

export type Filter =
  | TextFilter
  | DateFilter
  | NumberFilter
  | SelectFilter
  | CustomFilter;

export interface UseMultipleFiltersOptions<T> {
  items: T[];
  initialFilters?: Filter[];
}

export interface UseMultipleFiltersReturn<T> {
  filtered: T[];
  filters: Record<string, Filter>;
  addFilter: (filter: Filter) => void;
  updateFilter: (id: string, updates: Partial<Filter>) => void;
  removeFilter: (id: string) => void;
  clearFilter: (id: string) => void;
  clearAllFilters: () => void;
  setFilterValue: (id: string, value: any) => void;
  toggleFilter: (id: string) => void;
  getFilterValue: (id: string) => any;
  isFilterActive: (id: string) => boolean;
}

/**
 * Hook inteligente para múltiplos filtros que permite combinar diferentes tipos de filtros
 * de forma agnóstica e flexível.
 *
 * @param options - Configurações do hook
 * @returns Objeto com dados filtrados e funções de controle
 */
export function useMultipleFilters<T>({
  items,
  initialFilters = [],
}: UseMultipleFiltersOptions<T>): UseMultipleFiltersReturn<T> {
  const [filters, setFilters] = useState<Record<string, Filter>>(() => {
    const initial: Record<string, Filter> = {};
    initialFilters.forEach((filter) => {
      initial[filter.id] = { ...filter, active: true };
    });
    return initial;
  });

  // Função para aplicar um filtro específico
  const applyFilter = useCallback((item: T, filter: Filter): boolean => {
    if (!filter.active) return true;

    switch (filter.type) {
      case "text": {
        const textFilter = filter as TextFilter;
        if (!textFilter.value) return true;

        const lowerValue = textFilter.value.toLowerCase();
        return textFilter.extractors.some((extractor) => {
          const extracted = extractor(item);
          return extracted?.toLowerCase().includes(lowerValue);
        });
      }

      case "date": {
        const dateFilter = filter as DateFilter;
        if (!dateFilter.value) return true;

        const itemDate = new Date((item as any)[dateFilter.field]);
        const filterDate = new Date(dateFilter.value);

        if (isNaN(itemDate.getTime())) return false;

        switch (dateFilter.range) {
          case "exact": {
            const startOfDay = new Date(filterDate);
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date(filterDate);
            endOfDay.setHours(23, 59, 59, 999);
            return itemDate >= startOfDay && itemDate <= endOfDay;
          }
          case "after":
            return itemDate > filterDate;
          case "before":
            return itemDate < filterDate;
          default:
            return itemDate >= filterDate;
        }
      }

      case "number": {
        const numberFilter = filter as NumberFilter;
        const itemValue = (item as any)[numberFilter.field];

        if (typeof itemValue !== "number") return false;

        switch (numberFilter.operator) {
          case "eq":
            return itemValue === numberFilter.value;
          case "gt":
            return itemValue > numberFilter.value;
          case "lt":
            return itemValue < numberFilter.value;
          case "gte":
            return itemValue >= numberFilter.value;
          case "lte":
            return itemValue <= numberFilter.value;
          default:
            return false;
        }
      }

      case "select": {
        const selectFilter = filter as SelectFilter;
        const itemValue = (item as any)[selectFilter.field];

        if (selectFilter.multiple) {
          return (
            Array.isArray(selectFilter.value) &&
            selectFilter.value.includes(itemValue)
          );
        }
        return itemValue === selectFilter.value;
      }

      case "custom": {
        const customFilter = filter as CustomFilter;
        return customFilter.filterFn(item, customFilter.value);
      }

      default:
        return true;
    }
  }, []);

  // Aplicar todos os filtros ativos
  const filtered = useMemo(() => {
    const activeFilters = Object.values(filters).filter(
      (filter) => filter.active
    );

    if (activeFilters.length === 0) return items;

    return items.filter((item) =>
      activeFilters.every((filter) => applyFilter(item, filter))
    );
  }, [items, filters, applyFilter]);

  // Adicionar novo filtro
  const addFilter = useCallback((filter: Filter) => {
    setFilters((prev) => ({
      ...prev,
      [filter.id]: { ...filter, active: true },
    }));
  }, []);

  // Atualizar filtro existente
  const updateFilter = useCallback((id: string, updates: Partial<Filter>) => {
    setFilters((prev) => {
      const current = prev[id];
      if (!current) return prev;

      return {
        ...prev,
        [id]: { ...current, ...updates } as Filter,
      };
    });
  }, []);

  // Remover filtro
  const removeFilter = useCallback((id: string) => {
    setFilters((prev) => {
      const { [id]: removed, ...rest } = prev;
      return rest;
    });
  }, []);

  // Limpar valor de um filtro específico
  const clearFilter = useCallback((id: string) => {
    setFilters((prev) => {
      const current = prev[id];
      if (!current) return prev;

      const clearedFilter = { ...current };

      switch (current.type) {
        case "text":
          (clearedFilter as TextFilter).value = "";
          break;
        case "date":
          (clearedFilter as DateFilter).value = "";
          break;
        case "number":
          (clearedFilter as NumberFilter).value = 0;
          break;
        case "select":
          (clearedFilter as SelectFilter).value = (
            clearedFilter as SelectFilter
          ).multiple
            ? []
            : "";
          break;
        case "custom":
          (clearedFilter as CustomFilter).value = null;
          break;
      }

      return {
        ...prev,
        [id]: clearedFilter as Filter,
      };
    });
  }, []);

  // Limpar todos os filtros
  const clearAllFilters = useCallback(() => {
    setFilters((prev) => {
      const cleared = {} as Record<string, Filter>;
      Object.keys(prev).forEach((id) => {
        const current = prev[id];
        const clearedFilter = { ...current };

        switch (current.type) {
          case "text":
            (clearedFilter as TextFilter).value = "";
            break;
          case "date":
            (clearedFilter as DateFilter).value = "";
            break;
          case "number":
            (clearedFilter as NumberFilter).value = 0;
            break;
          case "select":
            (clearedFilter as SelectFilter).value = (
              clearedFilter as SelectFilter
            ).multiple
              ? []
              : "";
            break;
          case "custom":
            (clearedFilter as CustomFilter).value = null;
            break;
        }

        cleared[id] = clearedFilter;
      });
      return cleared;
    });
  }, []);

  // Definir valor de um filtro
  const setFilterValue = useCallback((id: string, value: any) => {
    setFilters((prev) => {
      const current = prev[id];
      if (!current) return prev;

      return {
        ...prev,
        [id]: { ...current, value },
      };
    });
  }, []);

  // Alternar ativação de um filtro
  const toggleFilter = useCallback((id: string) => {
    setFilters((prev) => {
      const current = prev[id];
      if (!current) return prev;

      return {
        ...prev,
        [id]: { ...current, active: !current.active },
      };
    });
  }, []);

  // Obter valor de um filtro
  const getFilterValue = useCallback(
    (id: string) => {
      return filters[id]?.value;
    },
    [filters]
  );

  // Verificar se um filtro está ativo
  const isFilterActive = useCallback(
    (id: string) => {
      return filters[id]?.active ?? false;
    },
    [filters]
  );

  return {
    filtered,
    filters,
    addFilter,
    updateFilter,
    removeFilter,
    clearFilter,
    clearAllFilters,
    setFilterValue,
    toggleFilter,
    getFilterValue,
    isFilterActive,
  };
}
