"use client";

import React, { useState } from "react";
import { clsx } from "clsx";

export interface AlertProps {
  variant: "info" | "success" | "warning" | "error";
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const variantStyles = {
  info: {
    bg: "var(--color-info-bg)",
    fg: "var(--color-info-fg)",
    role: "status" as const,
  },
  success: {
    bg: "var(--color-success-bg)",
    fg: "var(--color-success-fg)",
    role: "status" as const,
  },
  warning: {
    bg: "var(--color-warning-bg)",
    fg: "var(--color-warning-fg)",
    role: "alert" as const,
  },
  error: {
    bg: "var(--color-error-bg)",
    fg: "var(--color-error-fg)",
    role: "alert" as const,
  },
};

export function Alert({
  variant,
  title,
  children,
  dismissible = false,
  onDismiss,
}: AlertProps) {
  const [dismissed, setDismissed] = useState(false);
  const { bg, fg, role } = variantStyles[variant];

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div
      role={role}
      style={{ backgroundColor: bg, color: fg }}
      className="flex gap-[var(--space-3)] p-[var(--space-4)] rounded-[var(--radius-md)] text-[var(--text-sm)]"
    >
      <div className="flex-1 min-w-0">
        {title && (
          <p className="font-[var(--font-weight-semibold)] mb-[var(--space-1)]">
            {title}
          </p>
        )}
        <div>{children}</div>
      </div>
      {dismissible && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={handleDismiss}
          className="shrink-0 hover:opacity-70 focus-visible:outline-2 rounded-[var(--radius-sm)]"
          style={{ color: fg }}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
