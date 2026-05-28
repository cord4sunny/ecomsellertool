"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type SectionBadgeProps = HTMLMotionProps<"span"> & {
  children: ReactNode;
};

export default function SectionBadge({
  children,
  className = "",
  ...props
}: SectionBadgeProps) {
  return (
    <motion.span
      className={`inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary ${className}`}
      {...props}
    >
      <span
        className="flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full bg-blue-200/80"
        aria-hidden="true"
      >
        <span className="h-[5px] w-[5px] rounded-full bg-primary" />
      </span>
      {children}
    </motion.span>
  );
}
