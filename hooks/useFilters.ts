"use client";

import { useCallback, useMemo, useState } from "react";
import type { FilterState } from "@/types";

const initial: FilterState = {
  startDate: null,
  endDate: null,
  category: "All",
};

export function useFilters() {
  const [filters, setFilters] = useState<FilterState>(initial);

  const setFilter = useCallback(<K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initial);
  }, []);

  const hasActiveFilters = useMemo(() => {
    return (
      filters.startDate !== null ||
      filters.endDate !== null ||
      filters.category !== "All"
    );
  }, [filters]);

  return { filters, setFilter, resetFilters, hasActiveFilters };
}
