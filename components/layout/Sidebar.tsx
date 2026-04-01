"use client";

import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  Receipt,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect } from "react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/expenses", label: "Expenses", icon: Receipt },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    close();
  }, [pathname, close]);

  const email = user?.email ?? "";
  const short =
    email.length > 22 ? `${email.slice(0, 20)}…` : email;

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={close}
            aria-label="Close menu overlay"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={cn(
          "fixed bottom-0 left-0 top-0 z-50 flex w-[260px] flex-col border-r border-gold/12 bg-obsidian/80 backdrop-blur-xl md:translate-x-0",
          "max-md:w-[min(280px,85vw)] max-md:transition-transform max-md:duration-300",
          mobileOpen ? "max-md:translate-x-0" : "max-md:-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-gold/10 px-5 py-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-gold" aria-hidden />
            <span className="font-display text-2xl font-semibold text-gold">
              ExpenseIQ
            </span>
          </Link>
          <button
            type="button"
            className="rounded-lg p-1 text-white/70 hover:bg-white/10 md:hidden"
            onClick={close}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          {links.map((link, i) => {
            const active =
              pathname === link.href ||
              (link.href !== "/dashboard" && pathname.startsWith(link.href));
            const Icon = link.icon;
            return (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * i, duration: 0.35 }}
              >
                <Link
                  href={link.href}
                  onClick={close}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "border-l-2 border-gold bg-gold/10 text-gold"
                      : "border-l-2 border-transparent text-white/70 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden />
                  <span>{link.label}</span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="border-t border-gold/10 p-4">
          <p className="truncate text-xs text-white/50" title={email}>
            {short}
          </p>
          <button
            type="button"
            onClick={() => {
              close();
              signOut();
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 py-2 text-sm text-red-300 transition-colors hover:bg-red-500/20"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </motion.aside>

      <div className="hidden w-[260px] shrink-0 md:block" aria-hidden />
    </>
  );
}
