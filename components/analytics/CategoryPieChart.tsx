"use client";

import { CATEGORY_COLORS, CATEGORY_ICONS, formatCurrency } from "@/lib/utils";
import type { CategoryStat } from "@/types";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export function CategoryPieChart({
  stats,
  totalAmount,
}: {
  stats: CategoryStat[];
  totalAmount: number;
}) {
  if (!stats.length || totalAmount <= 0) {
    return (
      <div className="glass flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-gold/12 p-8 text-center">
        <h3 className="font-display text-xl font-semibold text-white">
          Spending by category
        </h3>
        <p className="mt-4 text-sm text-white/50">No category data yet.</p>
      </div>
    );
  }

  const data = stats.map((s) => ({
    name: s.category,
    value: s.total,
    percentage: s.percentage,
  }));

  return (
    <div className="glass flex h-full min-h-[420px] flex-col rounded-2xl border border-gold/12 p-4 md:p-6">
      <h3 className="font-display text-xl font-semibold text-white">
        Spending by category
      </h3>
      <div className="relative mt-2 flex flex-1 flex-col items-center">
        <div className="h-[280px] w-full max-w-md">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                isAnimationActive
                animationDuration={900}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={CATEGORY_COLORS[entry.name as keyof typeof CATEGORY_COLORS]}
                    stroke="rgba(10,10,15,0.6)"
                  />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const p = payload[0].payload as {
                    name: string;
                    value: number;
                    percentage: number;
                  };
                  return (
                    <div className="rounded-xl border border-gold/25 bg-obsidian/95 px-3 py-2 text-sm shadow-glass backdrop-blur-xl">
                      <p className="text-gold">
                        {CATEGORY_ICONS[p.name as keyof typeof CATEGORY_ICONS]} {p.name}
                      </p>
                      <p className="text-white">{formatCurrency(p.value)}</p>
                      <p className="text-white/50">{p.percentage.toFixed(1)}%</p>
                    </div>
                  );
                }}
              />
              <Legend
                verticalAlign="bottom"
                content={() => (
                  <ul className="mt-4 flex flex-col gap-2 text-sm">
                    {stats.map((s) => (
                      <li
                        key={s.category}
                        className="flex items-center justify-between gap-4 text-white/80"
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: CATEGORY_COLORS[s.category],
                            }}
                          />
                          <span>
                            {CATEGORY_ICONS[s.category]} {s.category}
                          </span>
                        </span>
                        <span className="text-gold/90">{s.percentage.toFixed(0)}%</span>
                      </li>
                    ))}
                  </ul>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="text-xs uppercase tracking-wide text-white/50">Total</p>
          <p className="font-display text-lg font-semibold text-gold md:text-xl">
            {formatCurrency(totalAmount)}
          </p>
        </div>
      </div>
    </div>
  );
}
