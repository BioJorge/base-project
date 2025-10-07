"use client";
// src/hooks/useFilter.ts

import { useState, useCallback, useEffect, useMemo } from "react";

/**
 * Generic hook to dynamically filter arrays of any type T.
 * Works well with asynchronously loaded data (e.g., after API fetch).
 *
 * @param items The original array of items to filter.
 * @param extractors An array of functions that extract strings from each item for comparison.
 *
 * @returns {
 *   filtered: the dynamically filtered array (with or without an active search term),
 *   apply: function that receives a term and applies the filter,
 *   clear: function that clears the filter and restores the full array
 * }
 */
export function useFilter<T>(
  items: T[],
  extractors: Array<(item: T) => string | undefined>
) {
  // State to store the current search term (e.g., "john", "admin")
  const [query, setQuery] = useState<string>("");

  // Memoize the filter function to prevent unnecessary recalculations
  const filterItems = useCallback(
    (searchQuery: string) => {
      const lower = searchQuery.toLowerCase();
      return items.filter((item) =>
        extractors.some((fn) => fn(item)?.toLowerCase().includes(lower))
      );
    },
    [items, extractors]
  );

  // Memoize the filtered results
  const filtered = useMemo(
    () => (query ? filterItems(query) : items),
    [query, filterItems, items]
  );

  /**
   * Applies the filter based on the provided search term.
   * Converts both the term and extracted values to lowercase for case-insensitive comparison.
   */
  const apply = useCallback((term: string) => {
    setQuery(term.toLowerCase());
  }, []);

  /**
   * Clears the current filter and restores the full dataset.
   * Useful to reset the search and show all items again.
   */
  const clear = useCallback(() => {
    setQuery("");
  }, []);

  // Return the filtered data along with the filter control functions
  return { filtered, apply, clear };
}
