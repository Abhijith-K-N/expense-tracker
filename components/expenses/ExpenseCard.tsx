"use client";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Expense } from "@/types";
import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
import { memo } from "react";

export const ExpenseCard = memo(function ExpenseCard({
  expense,
  onEdit,
  onDelete,
}: {
  expense: Expense;
  onEdit: (e: Expense) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="group relative overflow-hidden transition-shadow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1 space-y-2">
            <Badge category={expense.category} />
            <p className="font-medium text-white/90">{expense.description}</p>
            <p className="text-sm text-white/50">{formatDate(expense.date)}</p>
          </div>
          <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
            <span className="font-display text-2xl font-semibold text-gold">
              {formatCurrency(expense.amount)}
            </span>
            <div className="flex gap-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
              <button
                type="button"
                onClick={() => onEdit(expense)}
                className="rounded-lg border border-gold/30 p-2 text-gold hover:bg-gold/10"
                aria-label="Edit expense"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(expense.id)}
                className="rounded-lg border border-red-500/40 p-2 text-red-300 hover:bg-red-500/10"
                aria-label="Delete expense"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
});
