"use client";

import { cn } from "@/lib/utils";

const sizes = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-[3px]",
};

export function LoadingSpinner({
  className,
  size = "md",
}: {
  className?: string;
  size?: keyof typeof sizes;
}) {
  return (
    <div
      className={cn(
        "inline-block animate-spin rounded-full border-gold/30 border-t-gold",
        sizes[size],
        className
      )}
      role="status"
      aria-label="Loading"
    />
  );
}
