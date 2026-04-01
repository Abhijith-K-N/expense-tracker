"use client";

import { Card } from "@/components/ui/Card";
import type { Expense } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import { Receipt } from "lucide-react";
import { ExpenseCard } from "./ExpenseCard";

function SkeletonCard() {
  return (
    <div className="glass overflow-hidden rounded-xl border border-gold/10 p-5">
      <div className="animate-pulse space-y-3">
        <div className="h-5 w-24 rounded bg-white/10" />
        <div className="h-4 w-3/4 max-w-md rounded bg-white/10" />
        <div className="h-3 w-32 rounded bg-white/5" />
      </div>
    </div>
  );
}

export function ExpenseList({
  expenses,
  loading,
  onEdit,
  onDelete,
}: {
  expenses: Expense[];
  loading: boolean;
  onEdit: (e: Expense) => void;
  onDelete: (id: string) => void;
}) {
  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!expenses.length) {
    return (
      <Card className="flex flex-col items-center justify-center py-16 text-center">
        <Receipt className="mb-4 h-14 w-14 text-gold/50" />
        <p className="font-display text-xl text-white/80">No expenses found</p>
        <p className="mt-2 max-w-sm text-sm text-white/50">
          Add your first expense to start tracking your spending.
        </p>
      </Card>
    );
  }

  return (
    <AnimatePresence mode="popLayout">
      <motion.ul className="space-y-4" layout>
        {expenses.map((e) => (
          <motion.li
            key={e.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3 }}
          >
            <ExpenseCard expense={e} onEdit={onEdit} onDelete={onDelete} />
          </motion.li>
        ))}
      </motion.ul>
    </AnimatePresence>
  );
}
