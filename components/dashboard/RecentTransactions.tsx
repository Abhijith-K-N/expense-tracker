"use client";

import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Expense } from "@/types";
import Link from "next/link";
import { motion } from "framer-motion";

export function RecentTransactions({ expenses }: { expenses: Expense[] }) {
  return (
    <div className="glass rounded-2xl border border-gold/12 p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-xl font-semibold text-white">
          Recent transactions
        </h3>
        <Link
          href="/expenses"
          className="text-sm font-medium text-gold transition-colors hover:text-gold/80"
        >
          View all
        </Link>
      </div>
      <ul className="mt-6 space-y-4">
        {expenses.length === 0 && (
          <li className="text-center text-sm text-white/50">
            No transactions yet.
          </li>
        )}
        {expenses.map((e, i) => (
          <motion.li
            key={e.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.35 }}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4 last:border-0 last:pb-0"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
              <Badge category={e.category} />
              <span className="truncate text-sm text-white/90">{e.description}</span>
            </div>
            <div className="flex w-full items-center justify-between sm:w-auto sm:flex-col sm:items-end sm:gap-1">
              <span className="text-xs text-white/50">{formatDate(e.date)}</span>
              <span className="font-display text-lg font-semibold text-gold">
                {formatCurrency(e.amount)}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
