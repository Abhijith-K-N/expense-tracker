"use client";

import { useAuth } from "@/hooks/useAuth";
import { format } from "date-fns";
import { Menu, LogOut, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";

function initials(email: string | undefined) {
  if (!email) return "?";
  const local = email.split("@")[0] ?? "";
  const parts = local.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return local.slice(0, 2).toUpperCase() || "?";
}

function firstName(email: string | undefined) {
  if (!email) return "there";
  const local = email.split("@")[0] ?? "there";
  const name = local.split(/[._-]/)[0];
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : "there";
}

export function Navbar({
  title,
  onMenuClick,
}: {
  title: string;
  onMenuClick?: () => void;
}) {
  const { user, signOut } = useAuth();
  const today = format(new Date(), "EEEE, MMMM d, yyyy");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-gold/10 bg-obsidian/40 px-4 py-4 backdrop-blur-xl md:px-8">
      <div>
        <div className="flex items-center gap-3 md:gap-0">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/20 text-gold md:hidden"
            onClick={onMenuClick}
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
              {title}
            </h1>
            <p className="text-sm text-white/50">{today}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <p className="hidden text-sm text-white/70 sm:block">
          Hi,{" "}
          <span className="font-medium text-gold">{firstName(user?.email)}</span>
        </p>

        {/* Avatar with dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-gold/30 to-teal/20 text-sm font-semibold text-white hover:border-gold/60 transition-colors"
            title={user?.email ?? ""}
          >
            {initials(user?.email)}
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gold/20 bg-obsidian/90 shadow-xl backdrop-blur-xl z-50">
              {/* User info */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gold/10">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-gold/30 to-teal/20 text-xs font-semibold text-white">
                  {initials(user?.email)}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-medium text-white truncate">{firstName(user?.email)}</p>
                  <p className="text-xs text-white/50 truncate">{user?.email}</p>
                </div>
              </div>

              {/* Sign out */}
              <button
                type="button"
                onClick={() => { setOpen(false); signOut(); }}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-white/5 rounded-b-xl transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}