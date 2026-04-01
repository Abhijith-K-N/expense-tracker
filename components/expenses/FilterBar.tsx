"use client";

import { Button } from "@/components/ui/Button";
import { CATEGORIES } from "@/lib/utils";
import type { Category, FilterState } from "@/types";
import { Filter, X } from "lucide-react";
import { useState } from "react";

export function FilterBar({
  filters,
  setFilter,
  resetFilters,
  hasActiveFilters,
}: {
  filters: FilterState;
  setFilter: <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => void;
  resetFilters: () => void;
  hasActiveFilters: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="glass mb-6 rounded-2xl border border-gold/12 p-4">
      <div className="flex items-center justify-between gap-3 md:hidden">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 rounded-xl border border-gold/30 px-3 py-2 text-sm text-gold"
        >
          <Filter className="h-4 w-4" />
          Filters
        </button>
        {hasActiveFilters && (
          <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
            <X className="h-4 w-4" /> Clear
          </Button>
        )}
      </div>

      <div
        className={`mt-4 flex flex-col gap-4 md:mt-0 md:flex-row md:flex-wrap md:items-end ${
          expanded ? "flex" : "hidden md:flex"
        }`}
      >
        <div className="flex min-w-[140px] flex-1 flex-col gap-1">
          <label className="text-xs font-medium text-white/60">From</label>
          <input
            type="date"
            value={filters.startDate ?? ""}
            onChange={(e) =>
              setFilter("startDate", e.target.value || null)
            }
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="flex min-w-[140px] flex-1 flex-col gap-1">
          <label className="text-xs font-medium text-white/60">To</label>
          <input
            type="date"
            value={filters.endDate ?? ""}
            onChange={(e) =>
              setFilter("endDate", e.target.value || null)
            }
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="flex min-w-[160px] flex-1 flex-col gap-1">
          <label className="text-xs font-medium text-white/60">Category</label>
          <select
            value={filters.category}
            onChange={(e) =>
              setFilter(
                "category",
                e.target.value as Category | "All"
              )
            }
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/40"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            className="hidden md:inline-flex"
            onClick={resetFilters}
          >
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
