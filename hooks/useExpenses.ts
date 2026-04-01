"use client";

import { createClient } from "@/lib/supabase/client";
import type { Expense, ExpenseFormData, FilterState } from "@/types";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

function mapRow(row: Record<string, unknown>): Expense {
  return {
    id: row.id as string,
    user_id: row.user_id as string,
    amount: Number(row.amount),
    category: row.category as Expense["category"],
    description: row.description as string,
    date: typeof row.date === "string" ? row.date : String(row.date),
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
  };
}

export function useExpenses(filters?: FilterState) {
  const supabase = createClient();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    let q = supabase
      .from("expenses")
      .select("*")
      .order("date", { ascending: false });

    if (filters?.startDate) {
      q = q.gte("date", filters.startDate);
    }
    if (filters?.endDate) {
      q = q.lte("date", filters.endDate);
    }
    if (filters?.category && filters.category !== "All") {
      q = q.eq("category", filters.category);
    }

    const { data, error: err } = await q;
    if (err) {
      setError(err.message);
      setExpenses([]);
    } else {
      setExpenses((data ?? []).map((r) => mapRow(r as Record<string, unknown>)));
    }
    setLoading(false);
  }, [
    supabase,
    filters?.startDate,
    filters?.endDate,
    filters?.category,
  ]);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const addExpense = useCallback(
    async (data: ExpenseFormData) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        toast.error("Not signed in");
        return;
      }

      const optimistic: Expense = {
        id: `temp-${Date.now()}`,
        user_id: user.id,
        amount: data.amount,
        category: data.category,
        description: data.description,
        date: data.date,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      setExpenses((prev) => [optimistic, ...prev]);

      const { data: inserted, error: err } = await supabase
        .from("expenses")
        .insert({
          user_id: user.id,
          amount: data.amount,
          category: data.category,
          description: data.description,
          date: data.date,
        })
        .select()
        .single();

      if (err) {
        setExpenses((prev) => prev.filter((e) => e.id !== optimistic.id));
        toast.error(err.message);
        return;
      }

      setExpenses((prev) =>
        prev.map((e) =>
          e.id === optimistic.id ? mapRow(inserted as Record<string, unknown>) : e
        )
      );
      toast.success("Expense added");
    },
    [supabase]
  );

  const updateExpense = useCallback(
    async (id: string, data: ExpenseFormData) => {
      const previous = expenses.find((e) => e.id === id);
      if (!previous) return;

      setExpenses((prev) =>
        prev.map((e) =>
          e.id === id
            ? {
                ...e,
                amount: data.amount,
                category: data.category,
                description: data.description,
                date: data.date,
                updated_at: new Date().toISOString(),
              }
            : e
        )
      );

      const { error: err } = await supabase
        .from("expenses")
        .update({
          amount: data.amount,
          category: data.category,
          description: data.description,
          date: data.date,
        })
        .eq("id", id);

      if (err) {
        setExpenses((prev) =>
          prev.map((e) => (e.id === id ? previous : e))
        );
        toast.error(err.message);
        return;
      }

      toast.success("Expense updated");
      await fetchExpenses();
    },
    [supabase, expenses, fetchExpenses]
  );

  const deleteExpense = useCallback(
    async (id: string) => {
      const previous = expenses.find((e) => e.id === id);
      if (!previous) return;

      setExpenses((prev) => prev.filter((e) => e.id !== id));

      const { error: err } = await supabase.from("expenses").delete().eq("id", id);

      if (err) {
        setExpenses((prev) => [previous, ...prev].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        ));
        toast.error(err.message);
        return;
      }

      toast.success("Expense deleted", {
        action: {
          label: "Undo",
          onClick: async () => {
            const {
              data: { user },
            } = await supabase.auth.getUser();
            if (!user) return;
            const { error: restoreErr } = await supabase.from("expenses").insert({
              user_id: user.id,
              amount: previous.amount,
              category: previous.category,
              description: previous.description,
              date: previous.date,
            });
            if (restoreErr) {
              toast.error(restoreErr.message);
              return;
            }
            toast.success("Restored");
            await fetchExpenses();
          },
        },
      });
    },
    [supabase, expenses, fetchExpenses]
  );

  return {
    expenses,
    loading,
    error,
    addExpense,
    updateExpense,
    deleteExpense,
    refetch: fetchExpenses,
  };
}
