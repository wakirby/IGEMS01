"use client";

import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { ImportResult } from "@/lib/import/types";

export interface EntityConfig {
  key: string;
  label: string;
  description: string;
  exportHref?: string;
}

interface ImportState {
  loading: boolean;
  result: ImportResult | null;
  error: string | null;
}

function EntityRow({ entity }: { entity: EntityConfig }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<ImportState>({
    loading: false,
    result: null,
    error: null,
  });
  const [errorsExpanded, setErrorsExpanded] = useState(false);

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset file input so the same file can be re-selected
    e.target.value = "";

    setState({ loading: true, result: null, error: null });
    setErrorsExpanded(false);

    try {
      const body = new FormData();
      body.append("file", file);

      const res = await fetch(`/api/data/import/${entity.key}`, {
        method: "POST",
        body,
      });

      if (res.status === 413) {
        setState({ loading: false, result: null, error: "File too large (max 2 MB)." });
        return;
      }

      const json = (await res.json()) as ImportResult | { error: string };

      if (!res.ok) {
        const errMsg = "error" in json ? json.error : "Import failed.";
        setState({ loading: false, result: null, error: errMsg });
        return;
      }

      setState({ loading: false, result: json as ImportResult, error: null });
    } catch {
      setState({ loading: false, result: null, error: "Network error — please try again." });
    }
  }

  const result = state.result;
  const errorRows = result?.rows.filter((r) => r.status === "error") ?? [];
  const allOk = result && result.errors === 0 && result.skipped === 0;

  return (
    <div
      className="border-b border-[var(--color-border)] last:border-b-0"
      style={{ padding: "var(--space-4) var(--space-6)" }}
    >
      <div className="flex flex-wrap items-start gap-[var(--space-4)]">
        {/* Entity info */}
        <div className="flex-1 min-w-0">
          <p
            className="font-[var(--font-weight-semibold)] text-[var(--color-text)]"
            style={{ fontSize: "var(--text-sm)" }}
          >
            {entity.label}
          </p>
          <p
            className="text-[var(--color-text-muted)] mt-[var(--space-1)]"
            style={{ fontSize: "var(--text-xs)" }}
          >
            {entity.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-[var(--space-2)] shrink-0">
          <a
            href={`/api/data/template/${entity.key}`}
            download
            className="inline-flex items-center gap-[var(--space-1)] px-[var(--space-3)] py-[var(--space-1)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]"
            style={{ fontSize: "var(--text-xs)" }}
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            Download Template
          </a>

          {entity.exportHref && (
            <a
              href={entity.exportHref}
              download
              className="inline-flex items-center gap-[var(--space-1)] px-[var(--space-3)] py-[var(--space-1)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]"
              style={{ fontSize: "var(--text-xs)" }}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
              Export Current Data
            </a>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            aria-label={`Import CSV for ${entity.label}`}
            className="sr-only"
            onChange={handleFileChange}
          />
          <Button
            variant="secondary"
            size="sm"
            loading={state.loading}
            onClick={handleImportClick}
          >
            Import CSV
          </Button>
        </div>
      </div>

      {/* Results */}
      {state.error && (
        <div
          className="mt-[var(--space-3)] rounded-[var(--radius-md)] border border-[var(--color-error)] px-[var(--space-3)] py-[var(--space-2)]"
          style={{
            backgroundColor: "color-mix(in srgb, var(--color-error) 10%, transparent)",
            fontSize: "var(--text-sm)",
            color: "var(--color-error)",
          }}
          role="alert"
        >
          {state.error}
        </div>
      )}

      {result && (
        <div className="mt-[var(--space-3)]">
          {allOk ? (
            <div
              className="rounded-[var(--radius-md)] border border-[var(--color-success)] px-[var(--space-3)] py-[var(--space-2)]"
              style={{
                backgroundColor: "color-mix(in srgb, var(--color-success) 10%, transparent)",
                fontSize: "var(--text-sm)",
                color: "var(--color-success)",
              }}
              role="status"
            >
              Success: {result.imported} imported, {result.skipped} skipped, {result.errors} errors
            </div>
          ) : (
            <div
              className="rounded-[var(--radius-md)] border border-[var(--color-border)] px-[var(--space-3)] py-[var(--space-2)]"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                fontSize: "var(--text-sm)",
              }}
            >
              <p className="text-[var(--color-text)]">
                {result.imported} imported,{" "}
                {result.skipped > 0 && (
                  <span className="text-[var(--color-text-muted)]">{result.skipped} skipped, </span>
                )}
                {result.errors > 0 && (
                  <span style={{ color: "var(--color-error)" }}>{result.errors} errors</span>
                )}
              </p>

              {errorRows.length > 0 && (
                <div className="mt-[var(--space-2)]">
                  <button
                    type="button"
                    onClick={() => setErrorsExpanded((x) => !x)}
                    className="text-[var(--color-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]"
                    style={{ fontSize: "var(--text-xs)" }}
                    aria-expanded={errorsExpanded}
                  >
                    {errorsExpanded ? "Hide" : "Show"} {errorRows.length} error row{errorRows.length !== 1 ? "s" : ""}
                  </button>

                  {errorsExpanded && (
                    <ul
                      className="mt-[var(--space-2)] flex flex-col gap-[var(--space-1)]"
                      role="list"
                    >
                      {errorRows.map((r) => (
                        <li
                          key={r.row}
                          className="rounded-[var(--radius-sm)] px-[var(--space-2)] py-[var(--space-1)] border border-[var(--color-border)]"
                          style={{
                            fontSize: "var(--text-xs)",
                            backgroundColor: "var(--color-surface-raised)",
                          }}
                        >
                          <span
                            className="font-[var(--font-weight-medium)]"
                            style={{ color: "var(--color-error)" }}
                          >
                            Row {r.row}:
                          </span>{" "}
                          <span className="text-[var(--color-text)]">
                            {r.errors?.join("; ")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface DataImportExportProps {
  entities: EntityConfig[];
}

export function DataImportExport({ entities }: DataImportExportProps) {
  return (
    <div
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-sm)]"
      style={{ backgroundColor: "var(--color-surface-raised)" }}
    >
      {entities.map((entity) => (
        <EntityRow key={entity.key} entity={entity} />
      ))}
    </div>
  );
}
