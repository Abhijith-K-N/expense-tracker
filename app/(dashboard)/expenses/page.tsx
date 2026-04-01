"use client";

import { ExpenseForm } from "@/components/expenses/ExpenseForm";
import { ExpenseList } from "@/components/expenses/ExpenseList";
import { FilterBar } from "@/components/expenses/FilterBar";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useExpenses } from "@/hooks/useExpenses";
import { useFilters } from "@/hooks/useFilters";
import type { Expense, ExpenseFormData } from "@/types";
import { Plus } from "lucide-react";
import { useCallback, useState } from "react";

export default function ExpensesPage() {
  const { filters, setFilter, resetFilters, hasActiveFilters } = useFilters();
  const { expenses, loading, addExpense, updateExpense, deleteExpense } =
    useExpenses(filters);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);

  const openAdd = useCallback(() => {
    setEditing(null);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((e: Expense) => {
    setEditing(e);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditing(null);
  }, []);

  const onSubmit = useCallback(
    async (data: ExpenseFormData) => {
      if (editing) {
        await updateExpense(editing.id, data);
      } else {
        await addExpense(data);
      }
      closeModal();
    },
    [editing, addExpense, updateExpense, closeModal]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
          Expenses
        </h1>
        <Button
          type="button"
          onClick={openAdd}
          className="shrink-0 self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Expense
        </Button>
      </div>

      <FilterBar
        filters={filters}
        setFilter={setFilter}
        resetFilters={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <ExpenseList
        expenses={expenses}
        loading={loading}
        onEdit={openEdit}
        onDelete={deleteExpense}
      />

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editing ? "Edit expense" : "Add expense"}
      >
        <ExpenseForm
          key={editing?.id ?? "new"}
          initialData={editing}
          onSubmit={onSubmit}
          onCancel={closeModal}
          submitLabel={editing ? "Save changes" : "Add expense"}
        />
      </Modal>
    </div>
  );
}
