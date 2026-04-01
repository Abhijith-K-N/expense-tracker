"use client";

import { useExpenses } from "@/hooks/useExpenses";
import {
  categoryBreakdownAll,
  last12MonthsData,
} from "@/lib/aggregations";
import { formatCurrency } from "@/lib/utils";
import dynamic from "next/dynamic";
import { useMemo } from "react";

const MonthlyTrendChart = dynamic(
  () =>
    import("@/components/analytics/MonthlyTrendChart").then((m) => ({
      default: m.MonthlyTrendChart,
    })),
  { ssr: false, loading: () => <ChartFallback /> }
);

const CategoryPieChart = dynamic(
  () =>
    import("@/components/analytics/CategoryPieChart").then((m) => ({
      default: m.CategoryPieChart,
    })),
  { ssr: false, loading: () => <ChartFallback tall /> }
);

function ChartFallback({ tall }: { tall?: boolean }) {
  return (
    <div
      className={`glass flex items-center justify-center rounded-2xl border border-gold/12 ${
        tall ? "min-h-[420px]" : "min-h-[360px]"
      }`}
    >
      <p className="text-sm text-white/50">Loading chart…</p>
    </div>
  );
}

export default function AnalyticsPage() {
  const { expenses, loading } = useExpenses();

  const monthly = useMemo(
    () => last12MonthsData(expenses, new Date()),
    [expenses]
  );
  const categoryStats = useMemo(
    () => categoryBreakdownAll(expenses),
    [expenses]
  );
  const totalAmount = useMemo(
    () => expenses.reduce((s, e) => s + e.amount, 0),
    [expenses]
  );

  return (
    <div className="space-y-10">
      <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
        Analytics
      </h1>

      {loading && (
        <p className="text-sm text-white/50">Syncing your data…</p>
      )}

      <MonthlyTrendChart data={monthly} />

      <div className="grid gap-8 lg:grid-cols-2">
        <CategoryPieChart stats={categoryStats} totalAmount={totalAmount} />
        <div className="glass overflow-hidden rounded-2xl border border-gold/12">
          <div className="border-b border-gold/10 px-6 py-4">
            <h3 className="font-display text-xl font-semibold text-white">
              Category summary
            </h3>
            <p className="text-sm text-white/50">
              Totals, counts, and averages per category
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-white/60">
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Count</th>
                  <th className="px-4 py-3 font-medium">Avg</th>
                </tr>
              </thead>
              <tbody>
                {categoryStats.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-8 text-center text-white/50"
                    >
                      No data yet.
                    </td>
                  </tr>
                )}
                {categoryStats.map((row) => (
                  <tr
                    key={row.category}
                    className="border-b border-white/5 text-white/85"
                  >
                    <td className="px-4 py-3">{row.category}</td>
                    <td className="px-4 py-3 text-gold">
                      {formatCurrency(row.total)}
                    </td>
                    <td className="px-4 py-3">{row.count}</td>
                    <td className="px-4 py-3">
                      {formatCurrency(row.count ? row.total / row.count : 0)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
