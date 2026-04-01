"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { LoadingSpinner } from "./LoadingSpinner";

const variants = {
  primary:
    "bg-gradient-to-r from-gold to-amber-500 text-obsidian font-semibold shadow-gold-glow hover:shadow-[0_20px_40px_rgba(240,165,0,0.25)]",
  ghost:
    "border border-gold/30 bg-transparent text-gold hover:border-gold hover:bg-gold/10",
  danger:
    "bg-red-600/90 text-white hover:bg-red-600 border border-red-500/50",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3 text-base rounded-xl",
};

export type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  loading?: boolean;
  children: ReactNode;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  loading,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled || loading ? 1 : 1.03 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <LoadingSpinner size="sm" className="border-t-obsidian" />}
      {children}
    </motion.button>
  );
}
