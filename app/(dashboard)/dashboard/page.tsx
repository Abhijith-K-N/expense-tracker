import { CategoryBreakdown } from "@/components/dashboard/CategoryBreakdown";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import {
  categoryBreakdownMonth,
  countThisMonth,
  last6MonthsData,
  mapExpenseRow,
  recentExpenses,
  topCategoryThisMonth,
  totalThisMonth,
  totalThisYear,
} from "@/lib/aggregations";
import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import dynamic from "next/dynamic";
import { redirect } from "next/navigation";

const SpendingChart = dynamic(
  () =>
    import("@/components/dashboard/SpendingChart").then((m) => ({
      default: m.SpendingChart,
    })),
  { ssr: false, loading: () => <ChartPlaceholder title="Monthly spending" /> }
);

function ChartPlaceholder({ title }: { title: string }) {
  return (
    <div className="glass flex h-[340px] items-center justify-center rounded-2xl border border-gold/12">
      <p className="text-sm text-white/50">{title}…</p>
    </div>
  );
}

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: rows } = await supabase
    .from("expenses")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false });

  const expenses = (rows ?? []).map((r) =>
    mapExpenseRow(r as Record<string, unknown>)
  );

  const now = new Date();
  const monthTotal = totalThisMonth(expenses, now);
  const yearTotal = totalThisYear(expenses, now);
  const expenseCountMonth = countThisMonth(expenses, now);
  const { category: topCat, amount: topCatAmount } = topCategoryThisMonth(
    expenses,
    now
  );
  const monthlyBars = last6MonthsData(expenses, now);
  const categoryStats = categoryBreakdownMonth(expenses, now);
  const recent = recentExpenses(expenses, 5);

  const subtitle = format(now, "EEEE, MMMM d, yyyy");

  return (
    <div className="space-y-10">
      <header>
        <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
          Dashboard
          <span className="mt-2 block h-1 w-24 rounded-full bg-gradient-to-r from-gold to-teal" />
        </h1>
        <p className="mt-3 text-sm text-white/60">{subtitle}</p>
      </header>

      <StatsGrid
        totalMonth={monthTotal}
        totalYear={yearTotal}
        countMonth={expenseCountMonth}
        topCategory={topCat}
        topCategoryAmount={topCatAmount}
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SpendingChart data={monthlyBars} />
        </div>
        <div className="space-y-6">
          <CategoryBreakdown stats={categoryStats} />
        </div>
      </div>

      <RecentTransactions expenses={recent} />
    </div>
  );
}
