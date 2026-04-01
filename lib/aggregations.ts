import type { Category, CategoryStat, Expense, MonthlyData } from "@/types";
import {
  eachMonthOfInterval,
  endOfMonth,
  format,
  isWithinInterval,
  parseISO,
  startOfMonth,
  startOfYear,
  subMonths,
} from "date-fns";

export function mapExpenseRow(row: Record<string, unknown>): Expense {
  return {
    id: row.id as string,
    user_id: row.user_id as string,
    amount: Number(row.amount),
    category: row.category as Category,
    description: row.description as string,
    date:
      typeof row.date === "string"
        ? row.date
        : format(row.date as Date, "yyyy-MM-dd"),
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
  };
}

export function totalThisMonth(expenses: Expense[], now = new Date()): number {
  const start = startOfMonth(now);
  const end = endOfMonth(now);
  return expenses
    .filter((e) => {
      const d = parseISO(e.date);
      return isWithinInterval(d, { start, end });
    })
    .reduce((s, e) => s + e.amount, 0);
}

export function totalThisYear(expenses: Expense[], now = new Date()): number {
  const start = startOfYear(now);
  const end = now;
  return expenses
    .filter((e) => {
      const d = parseISO(e.date);
      return isWithinInterval(d, { start, end });
    })
    .reduce((s, e) => s + e.amount, 0);
}

export function countThisMonth(expenses: Expense[], now = new Date()): number {
  const start = startOfMonth(now);
  const end = endOfMonth(now);
  return expenses.filter((e) => {
    const d = parseISO(e.date);
    return isWithinInterval(d, { start, end });
  }).length;
}

export function topCategoryThisMonth(
  expenses: Expense[],
  now = new Date()
): { category: Category | null; amount: number } {
  const start = startOfMonth(now);
  const end = endOfMonth(now);
  const monthExpenses = expenses.filter((e) => {
    const d = parseISO(e.date);
    return isWithinInterval(d, { start, end });
  });
  const map = new Map<Category, number>();
  for (const e of monthExpenses) {
    map.set(e.category, (map.get(e.category) ?? 0) + e.amount);
  }
  let best: Category | null = null;
  let max = 0;
  map.forEach((v, c) => {
    if (v > max) {
      max = v;
      best = c;
    }
  });
  return { category: best, amount: max };
}

export function last6MonthsData(expenses: Expense[], now = new Date()): MonthlyData[] {
  const months = eachMonthOfInterval({
    start: subMonths(startOfMonth(now), 5),
    end: startOfMonth(now),
  });
  return months.map((m) => {
    const start = startOfMonth(m);
    const end = endOfMonth(m);
    const total = expenses
      .filter((e) => {
        const d = parseISO(e.date);
        return isWithinInterval(d, { start, end });
      })
      .reduce((s, e) => s + e.amount, 0);
    return {
      month: format(m, "MMM yy"),
      total,
    };
  });
}

export function last12MonthsData(expenses: Expense[], now = new Date()): MonthlyData[] {
  const months = eachMonthOfInterval({
    start: subMonths(startOfMonth(now), 11),
    end: startOfMonth(now),
  });
  return months.map((m) => {
    const start = startOfMonth(m);
    const end = endOfMonth(m);
    const total = expenses
      .filter((e) => {
        const d = parseISO(e.date);
        return isWithinInterval(d, { start, end });
      })
      .reduce((s, e) => s + e.amount, 0);
    return {
      month: format(m, "MMM yy"),
      total,
    };
  });
}

export function categoryBreakdownMonth(
  expenses: Expense[],
  now = new Date()
): CategoryStat[] {
  const start = startOfMonth(now);
  const end = endOfMonth(now);
  const monthExpenses = expenses.filter((e) => {
    const d = parseISO(e.date);
    return isWithinInterval(d, { start, end });
  });
  const total = monthExpenses.reduce((s, e) => s + e.amount, 0);
  const map = new Map<Category, { total: number; count: number }>();
  for (const e of monthExpenses) {
    const cur = map.get(e.category) ?? { total: 0, count: 0 };
    cur.total += e.amount;
    cur.count += 1;
    map.set(e.category, cur);
  }
  const stats: CategoryStat[] = [];
  map.forEach((v, category) => {
    stats.push({
      category,
      total: v.total,
      count: v.count,
      percentage: total > 0 ? (v.total / total) * 100 : 0,
    });
  });
  return stats.sort((a, b) => b.total - a.total);
}

export function categoryBreakdownAll(
  expenses: Expense[]
): CategoryStat[] {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const map = new Map<Category, { total: number; count: number }>();
  for (const e of expenses) {
    const cur = map.get(e.category) ?? { total: 0, count: 0 };
    cur.total += e.amount;
    cur.count += 1;
    map.set(e.category, cur);
  }
  const stats: CategoryStat[] = [];
  map.forEach((v, category) => {
    stats.push({
      category,
      total: v.total,
      count: v.count,
      percentage: total > 0 ? (v.total / total) * 100 : 0,
    });
  });
  return stats.sort((a, b) => b.total - a.total);
}

export function recentExpenses(expenses: Expense[], limit = 5): Expense[] {
  return [...expenses]
    .sort((a, b) => parseISO(b.date).getTime() - parseISO(a.date).getTime())
    .slice(0, limit);
}
