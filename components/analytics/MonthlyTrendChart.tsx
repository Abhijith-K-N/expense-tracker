"use client";

import { formatCurrency } from "@/lib/utils";
import type { MonthlyData } from "@/types";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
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

export function MonthlyTrendChart({ data }: { data: MonthlyData[] }) {
  return (
    <div className="glass w-full rounded-2xl border border-gold/12 p-4 md:p-6">
      <h3 className="font-display text-xl font-semibold text-white">
        Spending trend (12 months)
      </h3>
      <div className="mt-4 h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="areaGoldTeal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f0a500" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#00d4aa" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="month"
              tick={{ fill: "rgba(240, 165, 0, 0.85)", fontSize: 11 }}
              axisLine={{ stroke: "rgba(240, 165, 0, 0.2)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "rgba(0, 212, 170, 0.85)", fontSize: 11 }}
              axisLine={{ stroke: "rgba(0, 212, 170, 0.2)" }}
              tickLine={false}
              tickFormatter={(v) =>
                `₹${v >= 100000 ? `${(v / 100000).toFixed(1)}L` : v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`
              }
            />
            <Tooltip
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
            <Area
              type="monotone"
              dataKey="total"
              stroke="none"
              fill="url(#areaGoldTeal)"
              fillOpacity={1}
            />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#f0a500"
              strokeWidth={3}
              dot={{ r: 4, fill: "#00d4aa", stroke: "#f0a500", strokeWidth: 2 }}
              activeDot={{ r: 6 }}
              isAnimationActive
              animationDuration={1200}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
