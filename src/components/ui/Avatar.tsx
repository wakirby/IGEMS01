import React from "react";
import { clsx } from "clsx";
import { getInitials } from "@/lib/format";

export interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-6 h-6 text-[0.6rem]",
  md: "w-8 h-8 text-[var(--text-xs)]",
  lg: "w-10 h-10 text-[var(--text-sm)]",
};

export function Avatar({ name, size = "md" }: AvatarProps) {
  const initials = getInitials(name);
  return (
    <div
      aria-label={name}
      className={clsx(
        "inline-flex items-center justify-center rounded-[var(--radius-full)] font-[var(--font-weight-semibold)] bg-[var(--color-surface-elevated)] text-[var(--color-text)] select-none shrink-0",
        sizeClasses[size]
      )}
    >
      {initials}
    </div>
  );
}
