"use client";

import { CATEGORY_COLORS, CATEGORY_ICONS, formatCurrency } from "@/lib/utils";
import type { CategoryStat } from "@/types";
import { motion } from "framer-motion";

export function CategoryBreakdown({ stats }: { stats: CategoryStat[] }) {
  if (!stats.length) {
    return (
      <div className="glass rounded-2xl border border-gold/12 p-6">
        <h3 className="font-display text-xl font-semibold text-white">
          Category breakdown
        </h3>
        <p className="mt-4 text-sm text-white/50">No spending data yet.</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl border border-gold/12 p-6">
      <h3 className="font-display text-xl font-semibold text-white">
        Category breakdown
      </h3>
      <ul className="mt-6 space-y-5">
        {stats.map((s, i) => (
          <li key={s.category} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-white/90">
                <span>{CATEGORY_ICONS[s.category]}</span>
                <span>{s.category}</span>
              </span>
              <span className="text-white/70">
                {formatCurrency(s.total)}{" "}
                <span className="text-gold/90">({s.percentage.toFixed(0)}%)</span>
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-gold to-teal"
                initial={{ width: 0 }}
                animate={{ width: `${s.percentage}%` }}
                transition={{ duration: 0.8, delay: 0.06 * i, ease: "easeOut" }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
