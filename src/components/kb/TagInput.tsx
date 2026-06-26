"use client";

import React, { useState, useRef } from "react";

export interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
  name?: string;
}

// KeywordInput is a semantic alias
export type KeywordInputProps = TagInputProps;

export function TagInput({
  value,
  onChange,
  placeholder = "Type and press Enter…",
  name,
}: TagInputProps) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const add = (tag: string) => {
    const t = tag.trim().toLowerCase();
    if (t && !value.includes(t)) {
      onChange([...value, t]);
    }
    setInput("");
  };

  const remove = (tag: string) => {
    onChange(value.filter((v) => v !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(input);
    } else if (e.key === "Backspace" && !input && value.length > 0) {
      remove(value[value.length - 1] ?? "");
    }
  };

  return (
    <div>
      {/* Hidden inputs for form submission */}
      {name && value.map((tag) => (
        <input key={tag} type="hidden" name={name} value={tag} />
      ))}
      <div
        className="flex flex-wrap gap-[var(--space-1)] p-[var(--space-2)] border border-[var(--color-border-strong)] rounded-[var(--radius-md)] bg-[var(--color-surface-raised)] cursor-text min-h-10 focus-within:border-[var(--color-primary)] focus-within:ring-2 focus-within:ring-[var(--color-primary)]/20"
        onClick={() => inputRef.current?.focus()}
      >
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 px-[var(--space-2)] py-0.5 bg-[var(--color-surface-elevated)] text-[var(--color-text)] rounded-[var(--radius-full)] text-[var(--text-xs)]"
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={(e) => { e.stopPropagation(); remove(tag); }}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-error)] focus-visible:outline-none"
            >
              ×
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={value.length === 0 ? placeholder : ""}
          className="flex-1 min-w-24 bg-transparent text-[var(--text-sm)] text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)]"
        />
      </div>
    </div>
  );
}

export function KeywordInput(props: KeywordInputProps) {
  return <TagInput {...props} />;
}
