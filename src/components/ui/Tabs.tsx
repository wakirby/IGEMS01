"use client";

import React, { useRef } from "react";
import { clsx } from "clsx";

export interface TabsProps {
  tabs: { id: string; label: string; badge?: string | number }[];
  active: string;
  onChange: (id: string) => void;
  children: React.ReactNode;
}

export function Tabs({ tabs, active, onChange, children }: TabsProps) {
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (next >= 0) {
      const nextTab = tabs[next];
      if (nextTab) {
        onChange(nextTab.id);
        tabRefs.current.get(nextTab.id)?.focus();
      }
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Tabs"
        className="flex gap-0 border-b border-[var(--color-border)]"
      >
        {tabs.map((tab, i) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                if (el) tabRefs.current.set(tab.id, el);
              }}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={clsx(
                "px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)] font-[var(--font-weight-medium)] border-b-2 -mb-px transition-colors whitespace-nowrap",
                "focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)] focus-visible:rounded-t-[var(--radius-sm)]",
                isActive
                  ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                  : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              )}
            >
              {tab.label}
              {tab.badge != null && (
                <span className="ml-[var(--space-2)] inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-[var(--radius-full)] text-[0.65rem] font-[var(--font-weight-semibold)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            hidden={tab.id !== active}
          >
            {tab.id === active && children}
          </div>
        ))}
      </div>
    </div>
  );
}
