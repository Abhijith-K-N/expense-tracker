"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { expenseFormSchema } from "@/lib/validations/expense";
import { CATEGORIES, CATEGORY_ICONS, cn } from "@/lib/utils";
import type { Category, Expense, ExpenseFormData } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const field = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export function ExpenseForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Save expense",
}: {
  initialData?: Expense | null;
  onSubmit: (data: ExpenseFormData) => void | Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: initialData
      ? {
          amount: initialData.amount,
          category: initialData.category,
          description: initialData.description,
          date: initialData.date.slice(0, 10),
        }
      : {
          amount: 0,
          category: "Food",
          description: "",
          date: new Date().toISOString().slice(0, 10),
        },
  });

  const category = watch("category");

  const submit = async (data: ExpenseFormData) => {
    await onSubmit(data);
  };

  return (
    <motion.form
      variants={container}
      initial="hidden"
      animate="show"
      onSubmit={handleSubmit(submit)}
      className="space-y-6"
    >
      <motion.div variants={field}>
        <Input
          label="Amount"
          type="number"
          step="0.01"
          min={0}
          leftAdornment={<span className="text-gold">₹</span>}
          error={errors.amount?.message}
          {...register("amount", { valueAsNumber: true })}
        />
      </motion.div>

      <motion.div variants={field}>
        <p className="mb-2 text-sm font-medium text-white/80">Category</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {CATEGORIES.map((cat: Category) => {
            const selected = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setValue("category", cat, { shouldValidate: true })}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-xs font-medium transition-colors",
                  selected
                    ? "border-gold bg-gold/15 text-gold"
                    : "border-white/10 bg-white/5 text-white/70 hover:border-gold/40"
                )}
              >
                <span className="text-lg">{CATEGORY_ICONS[cat]}</span>
                {cat}
              </button>
            );
          })}
        </div>
        {errors.category && (
          <p className="mt-1 text-sm text-red-400">{errors.category.message}</p>
        )}
        <input type="hidden" {...register("category")} />
      </motion.div>

      <motion.div variants={field}>
        <label
          htmlFor="expense-description"
          className="mb-1.5 block text-sm font-medium text-white/80"
        >
          Description
        </label>
        <textarea
          id="expense-description"
          rows={3}
          className={cn(
            "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40",
            "focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/40",
            errors.description && "border-red-500/60"
          )}
          placeholder="What was this expense for?"
          {...register("description")}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-400">{errors.description.message}</p>
        )}
      </motion.div>

      <motion.div variants={field}>
        <Input
          label="Date"
          type="date"
          error={errors.date?.message}
          {...register("date")}
        />
      </motion.div>

      <motion.div variants={field} className="flex flex-wrap gap-3">
        <Button type="submit" loading={isSubmitting} disabled={isSubmitting}>
          {submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </motion.div>
    </motion.form>
  );
}
