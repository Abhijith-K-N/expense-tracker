"use client";

import { formatCurrency } from "@/lib/utils";
import type { MonthlyData } from "@/types";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const tooltipStyle = {
  backgroundColor: "rgba(10, 10, 15, 0.92)",
  border: "1px solid rgba(240, 165, 0, 0.25)",
  borderRadius: "12px",
  padding: "12px 16px",
  backdropFilter: "blur(12px)",
};

export function SpendingChart({ data }: { data: MonthlyData[] }) {
  return (
    <div className="glass h-[340px] w-full rounded-2xl border border-gold/12 p-4 md:p-6">
      <h3 className="font-display text-xl font-semibold text-white">
        Monthly spending (last 6 months)
      </h3>
      <div className="mt-4 h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="barGoldTeal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f0a500" />
                <stop offset="100%" stopColor="#00d4aa" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="month"
              tick={{ fill: "rgba(240, 165, 0, 0.85)", fontSize: 12 }}
              axisLine={{ stroke: "rgba(240, 165, 0, 0.2)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "rgba(0, 212, 170, 0.85)", fontSize: 12 }}
              axisLine={{ stroke: "rgba(0, 212, 170, 0.2)" }}
              tickLine={false}
              tickFormatter={(v) => `₹${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
            />
            <Tooltip
              cursor={{ fill: "rgba(240, 165, 0, 0.08)" }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const row = payload[0].payload as MonthlyData;
                return (
                  <div style={tooltipStyle}>
                    <p className="text-sm text-gold">{row.month}</p>
                    <p className="text-lg font-semibold text-white">
                      {formatCurrency(row.total)}
                    </p>
                  </div>
                );
              }}
            />
            <Bar
              dataKey="total"
              fill="url(#barGoldTeal)"
              radius={[8, 8, 0, 0]}
              maxBarSize={48}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
