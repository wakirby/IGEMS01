import React from "react";
import { clsx } from "clsx";

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
}

export function Card({ children, className, padded = true }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)]",
        padded && "p-[var(--space-4)]",
        className
      )}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CardHeader
// ---------------------------------------------------------------------------

export interface CardHeaderProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  level?: 2 | 3;
}

export function CardHeader({
  title,
  description,
  actions,
  children,
  level = 2,
}: CardHeaderProps) {
  const Heading = `h${level}` as "h2" | "h3";

  return (
    <div className="flex items-start justify-between gap-[var(--space-4)] px-[var(--space-6)] py-[var(--space-4)] border-b border-[var(--color-border)]">
      <div className="min-w-0">
        {title && (
          <Heading className="text-[var(--text-base)] font-[var(--font-weight-semibold)] text-[var(--color-text)] truncate">
            {title}
          </Heading>
        )}
        {description && (
          <p className="mt-[var(--space-1)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
            {description}
          </p>
        )}
        {children}
      </div>
      {actions && (
        <div className="flex items-center gap-[var(--space-2)] shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CardBody
// ---------------------------------------------------------------------------

export interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export function CardBody({ children, className }: CardBodyProps) {
  return (
    <div className={clsx("p-[var(--space-4)]", className)}>{children}</div>
  );
}
