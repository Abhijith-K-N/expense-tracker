"use client";

import { Card } from "@/components/ui/Card";
import { useCountUp } from "@/hooks/useCountUp";
import { formatCurrency } from "@/lib/utils";
import type { Category } from "@/types";
import { motion } from "framer-motion";
import { PieChart, Receipt, TrendingUp, Wallet } from "lucide-react";
import { memo, type ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: number;
  format: "currency" | "number";
  icon: ReactNode;
  accent: "gold" | "teal" | "purple" | "orange";
};

const accentRing: Record<StatCardProps["accent"], string> = {
  gold: "from-gold/40 to-amber-600/20",
  teal: "from-teal/40 to-emerald-600/20",
  purple: "from-purple-500/40 to-violet-600/20",
  orange: "from-orange-500/40 to-amber-600/20",
};

const StatsCard = memo(function StatsCard({
  label,
  value,
  format,
  icon,
  accent,
}: StatCardProps) {
  const animated = useCountUp(
    format === "currency" ? Math.round(value) : value,
    1.2
  );
  const display =
    format === "currency"
      ? formatCurrency(animated)
      : animated.toLocaleString("en-IN");

  return (
    <Card hover>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-white/60">{label}</p>
          <motion.p
            className="font-display mt-2 text-3xl font-semibold text-white md:text-4xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {display}
          </motion.p>
        </div>
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accentRing[accent]} border border-white/10`}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
});

export function StatsGrid({
  totalMonth,
  totalYear,
  countMonth,
  topCategory,
  topCategoryAmount,
}: {
  totalMonth: number;
  totalYear: number;
  countMonth: number;
  topCategory: Category | null;
  topCategoryAmount: number;
}) {
  const topLabel = topCategory
    ? `${topCategory} (${formatCurrency(topCategoryAmount)})`
    : "—";

  return (
    <motion.div
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.08 },
        },
      }}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: { opacity: 1, y: 0 },
        }}
      >
        <StatsCard
          label="Total This Month"
          value={totalMonth}
          format="currency"
          accent="gold"
          icon={<Wallet className="h-6 w-6 text-gold" />}
        />
      </motion.div>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: { opacity: 1, y: 0 },
        }}
      >
        <StatsCard
          label="Total This Year"
          value={totalYear}
          format="currency"
          accent="teal"
          icon={<TrendingUp className="h-6 w-6 text-teal" />}
        />
      </motion.div>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: { opacity: 1, y: 0 },
        }}
      >
        <StatsCard
          label="Expenses This Month"
          value={countMonth}
          format="number"
          accent="purple"
          icon={<Receipt className="h-6 w-6 text-luxury-violet" />}
        />
      </motion.div>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: { opacity: 1, y: 0 },
        }}
      >
        <Card hover>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-white/60">Biggest Category (Month)</p>
              <p className="font-display mt-2 text-xl font-semibold text-white md:text-2xl">
                {topLabel}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/40 to-amber-600/20 border border-white/10">
              <PieChart className="h-6 w-6 text-orange-300" />
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
