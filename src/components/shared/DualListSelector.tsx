"use client";

import React, { useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";

export interface DualListSelectorProps {
  available: { id: string; label: string }[];
  selected: { id: string; label: string }[];
  onChange: (selectedIds: string[]) => void;
  availableLabel?: string;
  selectedLabel?: string;
  searchable?: boolean;
}

export function DualListSelector({
  available,
  selected,
  onChange,
  availableLabel = "Available",
  selectedLabel = "Selected",
  searchable = true,
}: DualListSelectorProps) {
  const [leftHighlighted, setLeftHighlighted] = useState<Set<string>>(new Set());
  const [rightHighlighted, setRightHighlighted] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");

  const selectedIds = new Set(selected.map((s) => s.id));
  const filteredAvailable = available.filter(
    (a) =>
      !selectedIds.has(a.id) &&
      (!search || a.label.toLowerCase().includes(search.toLowerCase()))
  );

  const moveRight = () => {
    const toAdd = available.filter((a) => leftHighlighted.has(a.id));
    onChange([...selected.map((s) => s.id), ...toAdd.map((a) => a.id)]);
    setLeftHighlighted(new Set());
  };

  const moveLeft = () => {
    const toRemove = rightHighlighted;
    onChange(selected.filter((s) => !toRemove.has(s.id)).map((s) => s.id));
    setRightHighlighted(new Set());
  };

  const toggleLeft = (id: string) => {
    setLeftHighlighted((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleRight = (id: string) => {
    setRightHighlighted((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const listClass =
    "h-48 overflow-y-auto border border-[var(--color-border)] rounded-[var(--radius-md)] bg-[var(--color-surface-raised)]";
  const itemClass =
    "flex items-center px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-sm)] cursor-pointer select-none hover:bg-[var(--color-surface-elevated)]";

  return (
    <div className="flex flex-col md:flex-row gap-[var(--space-4)] items-start">
      {/* Left — available */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-[var(--space-2)]">
          <p className="text-[var(--text-xs)] font-[var(--font-weight-medium)] uppercase tracking-wide text-[var(--color-text-muted)]">
            {availableLabel}
          </p>
          <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
            {filteredAvailable.length}
          </span>
        </div>
        {searchable && (
          <input
            type="search"
            placeholder="Search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search available items"
            className="w-full mb-[var(--space-2)] h-8 px-[var(--space-3)] text-[var(--text-sm)] rounded-[var(--radius-md)] bg-[var(--color-surface-raised)] border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-primary)]"
          />
        )}
        <ul
          role="listbox"
          aria-multiselectable="true"
          aria-label={availableLabel}
          className={listClass}
        >
          {filteredAvailable.length === 0 ? (
            <li className="p-[var(--space-4)] text-[var(--text-sm)] text-[var(--color-text-muted)] text-center">
              No items
            </li>
          ) : (
            filteredAvailable.map((item) => (
              <li
                key={item.id}
                role="option"
                aria-selected={leftHighlighted.has(item.id)}
                onClick={() => toggleLeft(item.id)}
                className={`${itemClass} ${leftHighlighted.has(item.id) ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]" : "text-[var(--color-text)]"}`}
              >
                {item.label}
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Controls */}
      <div className="flex md:flex-col gap-[var(--space-2)] justify-center pt-0 md:pt-16">
        <Button
          variant="secondary"
          size="sm"
          onClick={moveRight}
          disabled={leftHighlighted.size === 0}
          aria-label="Move selected to selected list"
        >
          →
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={moveLeft}
          disabled={rightHighlighted.size === 0}
          aria-label="Move selected back to available"
        >
          ←
        </Button>
      </div>

      {/* Right — selected */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-[var(--space-2)]">
          <p className="text-[var(--text-xs)] font-[var(--font-weight-medium)] uppercase tracking-wide text-[var(--color-text-muted)]">
            {selectedLabel}
          </p>
          <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
            {selected.length}
          </span>
        </div>
        <ul
          role="listbox"
          aria-multiselectable="true"
          aria-label={selectedLabel}
          className={listClass}
        >
          {selected.length === 0 ? (
            <li className="p-[var(--space-4)] text-[var(--text-sm)] text-[var(--color-text-muted)] text-center">
              None selected
            </li>
          ) : (
            selected.map((item) => (
              <li
                key={item.id}
                role="option"
                aria-selected={rightHighlighted.has(item.id)}
                onClick={() => toggleRight(item.id)}
                className={`${itemClass} ${rightHighlighted.has(item.id) ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]" : "text-[var(--color-text)]"}`}
              >
                {item.label}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
