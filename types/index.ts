export type Category =
  | "Food"
  | "Travel"
  | "Bills"
  | "Shopping"
  | "Entertainment"
  | "Health"
  | "Education"
  | "Other";

export type Expense = {
  id: string;
  user_id: string;
  amount: number;
  category: Category;
  description: string;
  date: string;
  created_at: string;
  updated_at: string;
};

export type ExpenseFormData = {
  amount: number;
  category: Category;
  description: string;
  date: string;
};

export type FilterState = {
  startDate: string | null;
  endDate: string | null;
  category: Category | "All";
};

export type CategoryStat = {
  category: Category;
  total: number;
  count: number;
  percentage: number;
};

export type MonthlyData = {
  month: string;
  total: number;
};
