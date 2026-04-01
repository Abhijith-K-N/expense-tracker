"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";

export function Card({
  className,
  children,
  hover = false,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  hover?: boolean;
}) {
  const cls = cn(
    "glass rounded-xl border border-gold/12 p-5 shadow-glass",
    className
  );

  if (hover) {
    return (
      <motion.div
        className={cls}
        whileHover={{
          y: -4,
          boxShadow: "0 20px 40px rgba(240,165,0,0.15)",
        }}
        transition={{ duration: 0.2 }}
        {...(props as HTMLMotionProps<"div">)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cls} {...props}>
      {children}
    </div>
  );
}
