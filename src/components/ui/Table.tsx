import React from "react";
import Link from "next/link";
import { clsx } from "clsx";

// ---------------------------------------------------------------------------
// Table
// ---------------------------------------------------------------------------

export interface TableProps {
  children: React.ReactNode;
  dense?: boolean;
  className?: string;
}

export function Table({ children, dense = true, className }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table
        className={clsx(
          "w-full border-collapse text-[var(--text-sm)] text-[var(--color-text)]",
          className
        )}
        data-dense={dense}
      >
        {children}
      </table>
    </div>
  );
}

// ---------------------------------------------------------------------------
// TableHead
// ---------------------------------------------------------------------------

export interface TableHeadProps {
  children: React.ReactNode;
}

export function TableHead({ children }: TableHeadProps) {
  return (
    <thead className="border-b border-[var(--color-border)]">
      {children}
    </thead>
  );
}

// ---------------------------------------------------------------------------
// TableBody
// ---------------------------------------------------------------------------

export interface TableBodyProps {
  children: React.ReactNode;
}

export function TableBody({ children }: TableBodyProps) {
  return <tbody>{children}</tbody>;
}

// ---------------------------------------------------------------------------
// TableRow
// ---------------------------------------------------------------------------

export interface TableRowProps {
  children: React.ReactNode;
  href?: string;
  selected?: boolean;
}

export function TableRow({ children, href, selected }: TableRowProps) {
  const base = clsx(
    "border-b border-[var(--color-border)] last:border-0",
    selected && "bg-[var(--color-surface-elevated)]",
    href &&
      "cursor-pointer hover:bg-[var(--color-surface-elevated)] focus-within:bg-[var(--color-surface-elevated)] transition-colors"
  );

  if (href) {
    return (
      <tr className={base}>
        <td colSpan={999} className="p-0">
          <Link
            href={href}
            className="flex w-full focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-[-2px]"
          >
            <table className="w-full">
              <tbody>
                <tr>{children}</tr>
              </tbody>
            </table>
          </Link>
        </td>
      </tr>
    );
  }

  return <tr className={base}>{children}</tr>;
}

// ---------------------------------------------------------------------------
// TableCell
// ---------------------------------------------------------------------------

export interface TableCellProps {
  children?: React.ReactNode;
  align?: "left" | "right" | "center";
  as?: "td" | "th";
  width?: string;
  className?: string;
}

export function TableCell({
  children,
  align = "left",
  as: Tag = "td",
  width,
  className,
}: TableCellProps) {
  const isHeader = Tag === "th";
  return (
    <Tag
      scope={isHeader ? "col" : undefined}
      style={{ width }}
      className={clsx(
        "px-[var(--space-3)] py-[var(--space-2)]",
        align === "right" && "text-right",
        align === "center" && "text-center",
        isHeader &&
          "text-[var(--text-xs)] font-[var(--font-weight-medium)] uppercase tracking-wide text-[var(--color-text-muted)] whitespace-nowrap",
        className
      )}
    >
      {children}
    </Tag>
  );
}
