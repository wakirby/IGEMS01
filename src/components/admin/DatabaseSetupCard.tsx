"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";

interface TableRow {
  name: string;
  rowCount: number;
}

interface DbStatus {
  connected: boolean;
  dbName?: string;
  tables?: TableRow[];
  expectedTables?: string[];
  missingTables?: string[];
  error?: string;
}

interface InitResult {
  ok: boolean;
  output?: string;
  error?: string;
}

type Mode = "init-missing" | "reset-fresh";

export function DatabaseSetupCard() {
  const [status, setStatus] = useState<DbStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<InitResult | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const fetchStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/db-status");
      const data = (await res.json()) as DbStatus;
      setStatus(data);
    } catch {
      setStatus({ connected: false, error: "Could not reach the server." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchStatus();
  }, [fetchStatus]);

  const handleInit = async (mode: Mode) => {
    setRunning(true);
    setResult(null);
    setConfirmReset(false);
    try {
      const res = await fetch("/api/admin/db-init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode }),
      });
      const data = (await res.json()) as InitResult;
      setResult(data);
      if (data.ok) await fetchStatus();
    } catch (err) {
      setResult({ ok: false, error: String(err) });
    } finally {
      setRunning(false);
    }
  };

  const missing = status?.missingTables ?? [];
  const allReady = status?.connected && missing.length === 0;
  const someExist =
    status?.connected && (status.tables?.length ?? 0) > 0 && missing.length > 0;

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      {/* Connection status */}
      <div className="flex items-center gap-[var(--space-3)]">
        {loading ? (
          <span
            style={{ backgroundColor: "var(--color-border)" }}
            className="w-3 h-3 rounded-full animate-pulse"
          />
        ) : status?.connected ? (
          <span
            style={{ backgroundColor: "var(--color-success)" }}
            className="w-3 h-3 rounded-full"
          />
        ) : (
          <span
            style={{ backgroundColor: "var(--color-error)" }}
            className="w-3 h-3 rounded-full"
          />
        )}
        <span className="text-[var(--text-sm)] text-[var(--color-text-muted)]">
          {loading
            ? "Checking connection…"
            : status?.connected
            ? `Connected — ${status.dbName}`
            : `Not connected${status?.error ? `: ${status.error}` : ""}`}
        </span>
        {!loading && (
          <button
            type="button"
            onClick={() => void fetchStatus()}
            className="text-[var(--text-xs)] text-[var(--color-primary)] hover:underline"
          >
            Refresh
          </button>
        )}
      </div>

      {/* Table summary */}
      {status?.connected && (
        <div className="grid grid-cols-3 gap-[var(--space-4)]">
          <Stat
            label="Tables found"
            value={String(status.tables?.length ?? 0)}
          />
          <Stat
            label="Expected"
            value={String(status.expectedTables?.length ?? 0)}
          />
          <Stat
            label="Missing"
            value={String(missing.length)}
            highlight={missing.length > 0}
          />
        </div>
      )}

      {/* Missing table list */}
      {missing.length > 0 && (
        <div>
          <p className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)] mb-[var(--space-2)]">
            Missing tables:
          </p>
          <div className="flex flex-wrap gap-[var(--space-2)]">
            {missing.map((t) => (
              <code
                key={t}
                style={{
                  backgroundColor: "var(--color-surface-raised)",
                  color: "var(--color-text-muted)",
                  borderRadius: "var(--radius-sm)",
                }}
                className="px-[var(--space-2)] py-[var(--space-1)] text-[var(--text-xs)]"
              >
                {t}
              </code>
            ))}
          </div>
        </div>
      )}

      {/* All ready */}
      {allReady && (
        <Alert variant="success">
          Database is fully initialized — all {status?.expectedTables?.length} tables are present.
        </Alert>
      )}

      {/* Actions */}
      {status?.connected && !allReady && (
        <div className="flex flex-col gap-[var(--space-4)]">
          {/* Option 1: Initialize missing (safe) */}
          <div
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
            }}
            className="p-[var(--space-4)] flex items-start gap-[var(--space-4)]"
          >
            <div className="flex-1">
              <p className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)]">
                {someExist ? "Connect to Existing Database" : "Fresh Installation"}
              </p>
              <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mt-[var(--space-1)]">
                {someExist
                  ? "Creates only the missing tables. Your existing data is preserved."
                  : "Creates all IGEMS tables on the connected database. Safe to run on an empty database."}
              </p>
            </div>
            <Button
              size="sm"
              loading={running}
              disabled={running}
              onClick={() => void handleInit("init-missing")}
            >
              {someExist ? "Create Missing Tables" : "Initialize Database"}
            </Button>
          </div>

          {/* Option 2: Reset fresh (destructive) */}
          <div
            style={{
              border: "1px solid var(--color-error)",
              borderRadius: "var(--radius-md)",
            }}
            className="p-[var(--space-4)] flex items-start gap-[var(--space-4)]"
          >
            <div className="flex-1">
              <p className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)]">
                Reset to Fresh Start
              </p>
              <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mt-[var(--space-1)]">
                Drops all tables and recreates them from scratch.{" "}
                <strong>All existing data will be permanently deleted.</strong>
              </p>
            </div>
            {confirmReset ? (
              <div className="flex gap-[var(--space-2)]">
                <Button
                  size="sm"
                  variant="danger"
                  loading={running}
                  disabled={running}
                  onClick={() => void handleInit("reset-fresh")}
                >
                  Confirm Reset
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={running}
                  onClick={() => setConfirmReset(false)}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                variant="danger"
                disabled={running}
                onClick={() => setConfirmReset(true)}
              >
                Reset Database
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <Alert variant={result.ok ? "success" : "error"} title={result.ok ? "Done" : "Failed"}>
          {result.ok ? (
            <>Tables initialized successfully.</>
          ) : (
            result.error ?? "An unexpected error occurred."
          )}
          {result.ok && result.output && (
            <pre className="mt-[var(--space-2)] text-[var(--text-xs)] whitespace-pre-wrap opacity-70">
              {result.output}
            </pre>
          )}
        </Alert>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--color-surface-raised)",
        borderRadius: "var(--radius-md)",
      }}
      className="p-[var(--space-3)] text-center"
    >
      <p
        style={{ color: highlight ? "var(--color-error)" : "var(--color-text)" }}
        className="text-[var(--text-xl)] font-[var(--font-weight-bold)]"
      >
        {value}
      </p>
      <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{label}</p>
    </div>
  );
}
