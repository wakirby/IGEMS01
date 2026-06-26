"use client";

import React from "react";
import { clsx } from "clsx";

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageSize, total, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  if (totalPages <= 1) return null;

  const btnBase =
    "inline-flex items-center justify-center w-9 h-9 rounded-[var(--radius-md)] text-[var(--text-sm)] border border-[var(--color-border)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] disabled:opacity-40 disabled:cursor-not-allowed";

  // Build page window around current page
  const pages: (number | "…")[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "…") {
      pages.push("…");
    }
  }

  return (
    <nav aria-label="Pagination" className="flex items-center gap-[var(--space-1)]">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={!hasPrev}
        aria-disabled={!hasPrev}
        aria-label="Previous page"
        className={clsx(
          btnBase,
          "bg-[var(--color-surface-raised)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)]"
        )}
      >
        ‹
      </button>

      {pages.map((p, i) =>
        p === "…" ? (
          <span
            key={`ellipsis-${i}`}
            className="w-9 h-9 flex items-center justify-center text-[var(--color-text-muted)] text-[var(--text-sm)]"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p as number)}
            aria-current={p === page ? "page" : undefined}
            className={clsx(
              btnBase,
              p === page
                ? "bg-[var(--color-primary)] text-[var(--color-primary-fg)] border-[var(--color-primary)]"
                : "bg-[var(--color-surface-raised)] text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]"
            )}
          >
            {p}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNext}
        aria-disabled={!hasNext}
        aria-label="Next page"
        className={clsx(
          btnBase,
          "bg-[var(--color-surface-raised)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)]"
        )}
      >
        ›
      </button>

      <span className="ml-[var(--space-2)] text-[var(--text-xs)] text-[var(--color-text-muted)]">
        {total} total
      </span>
    </nav>
  );
}
