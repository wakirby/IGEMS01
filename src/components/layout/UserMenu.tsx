"use client";

import React, { useState, useRef, useEffect } from "react";
import { Avatar } from "@/components/ui/Avatar";
import type { SessionUser } from "@/lib/types";
import { signOut } from "next-auth/react";

export interface UserMenuProps {
  user: SessionUser;
  onThemeToggle?: () => void;
}

export function UserMenu({ user, onThemeToggle }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", keyHandler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", keyHandler);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`User menu for ${user.displayName}`}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-[var(--space-2)] p-1 rounded-[var(--radius-md)] hover:bg-[var(--color-surface-elevated)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]"
      >
        <Avatar name={user.displayName} size="sm" />
        <span className="hidden sm:block text-[var(--text-sm)] text-[var(--color-text)] max-w-32 truncate">
          {user.displayName}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          style={{ zIndex: "var(--z-dropdown)" }}
          className="absolute right-0 mt-1 w-52 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-[var(--radius-md)] shadow-[var(--shadow-md)] py-1"
        >
          <div className="px-[var(--space-3)] py-[var(--space-2)] border-b border-[var(--color-border)]">
            <p className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)] truncate">
              {user.displayName}
            </p>
            {user.email && (
              <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] truncate">
                {user.email}
              </p>
            )}
          </div>
          {onThemeToggle && (
            <button
              role="menuitem"
              type="button"
              onClick={() => { onThemeToggle(); setOpen(false); }}
              className="w-full text-left px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-sm)] text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] focus-visible:outline-none"
            >
              Toggle theme
            </button>
          )}
          <button
            role="menuitem"
            type="button"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="w-full text-left px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-sm)] text-[var(--color-error)] hover:bg-[var(--color-error-bg)] focus-visible:outline-none"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
