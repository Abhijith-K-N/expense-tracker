"use client";

import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    error?: string;
    leftAdornment?: ReactNode;
  }
>(function Input({ className, label, error, leftAdornment, id, ...props }, ref) {
  const inputId = id ?? props.name;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-white/80"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {leftAdornment && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gold/90">
            {leftAdornment}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40",
            "focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/40",
            leftAdornment && "pl-9",
            error && "border-red-500/60 focus:ring-red-500/40",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1.5 text-sm text-red-400">{error}</p>}
    </div>
  );
});
