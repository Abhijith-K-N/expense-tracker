"use client";

import { CATEGORY_COLORS, CATEGORY_ICONS, cn } from "@/lib/utils";
import type { Category } from "@/types";

export function Badge({
  category,
  className,
}: {
  category: Category;
  className?: string;
}) {
  const color = CATEGORY_COLORS[category];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm",
        className
      )}
      style={{
        borderColor: `${color}55`,
        backgroundColor: `${color}22`,
        color,
      }}
    >
      <span aria-hidden>{CATEGORY_ICONS[category]}</span>
      {category}
    </span>
  );
}
