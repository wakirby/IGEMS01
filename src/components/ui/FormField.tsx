"use client";

import React from "react";
import { clsx } from "clsx";

export interface FormFieldProps {
  name: string;
  label: string;
  type: "text" | "email" | "number" | "textarea" | "select" | "fk-select" | "date" | "checkbox";
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  hint?: string;
  options?: { value: string; label: string }[];
  fkSource?: string;
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const inputBaseClass = clsx(
  "w-full px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-sm)] rounded-[var(--radius-md)]",
  "bg-[var(--color-surface-raised)] text-[var(--color-text)]",
  "border border-[var(--color-border-strong)]",
  "focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "placeholder:text-[var(--color-text-muted)]"
);

export function FormField({
  name,
  label,
  type,
  value,
  defaultValue,
  onChange,
  placeholder,
  required,
  disabled,
  error,
  hint,
  options,
  rows = 4,
  min,
  max,
  step,
  checked,
  onCheckedChange,
}: FormFieldProps) {
  const id = React.useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(" ");

  const commonProps = {
    id,
    name,
    required,
    disabled,
    "aria-required": required,
    "aria-invalid": error ? ("true" as const) : undefined,
    "aria-describedby": describedBy || undefined,
  };

  const handleChange = onChange
    ? (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        onChange(e.target.value)
    : undefined;

  if (type === "checkbox") {
    return (
      <div className="flex items-center gap-[var(--space-2)]">
        <input
          {...commonProps}
          type="checkbox"
          checked={checked}
          onChange={(e) => onCheckedChange?.(e.target.checked)}
          className="h-4 w-4 rounded border-[var(--color-border-strong)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]"
        />
        <label htmlFor={id} className="text-[var(--text-sm)] text-[var(--color-text)]">
          {label}
          {required && <span className="text-[var(--color-error)] ml-1" aria-hidden="true">*</span>}
        </label>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[var(--space-1)]">
      <label
        htmlFor={id}
        className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)]"
      >
        {label}
        {required && (
          <span className="text-[var(--color-error)] ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {type === "textarea" ? (
        <textarea
          {...commonProps}
          value={value as string | undefined}
          defaultValue={defaultValue as string | undefined}
          onChange={handleChange}
          placeholder={placeholder}
          rows={rows}
          className={clsx(inputBaseClass, "resize-y")}
        />
      ) : type === "select" || type === "fk-select" ? (
        <select
          {...commonProps}
          value={value as string | undefined}
          defaultValue={defaultValue as string | undefined}
          onChange={handleChange}
          className={inputBaseClass}
        >
          <option value="">— Select —</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...commonProps}
          type={type}
          value={value as string | number | undefined}
          defaultValue={defaultValue as string | number | undefined}
          onChange={handleChange}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          className={clsx(
            inputBaseClass,
            error && "border-[var(--color-error)] focus:ring-[var(--color-error)]/20"
          )}
        />
      )}

      {hint && !error && (
        <p id={hintId} className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-[var(--text-xs)] text-[var(--color-error)]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
