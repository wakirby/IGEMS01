import { db } from "./db";
import { ticketSequences, tickets } from "./db/schema";
import { sql, eq } from "drizzle-orm";
import {
  STATUS_DELAYED,
  STATUS_RESOLVED,
  STATUS_CLOSED,
  STATUS_NEW,
} from "./constants";

/**
 * Generate the next ticket number using an atomic per-year counter.
 *
 * Uses MariaDB's LAST_INSERT_ID(expr) upsert trick to increment atomically
 * without locks or SELECT + INSERT races.
 * Returns "TKT-YYYY-NNNNN".
 */
export async function generateTicketNumber(): Promise<string> {
  const year = new Date().getFullYear();

  // Atomic upsert: insert year if new, otherwise increment last_seq
  await db.execute(
    sql`INSERT INTO ticket_sequences (\`year\`, last_seq)
        VALUES (${year}, LAST_INSERT_ID(1))
        ON DUPLICATE KEY UPDATE last_seq = LAST_INSERT_ID(last_seq + 1)`
  );

  const [row] = await db.execute<{ id: number }>(
    sql`SELECT LAST_INSERT_ID() AS id`
  );

  // row is the raw mysql2 result — index 0 is the first result row
  const seq = (row as unknown as Array<{ id: number }>)[0]?.id ?? 1;
  const padded = String(seq).padStart(5, "0");
  return `TKT-${year}-${padded}`;
}

interface StatusTransitionResult {
  resolvedAt: Date | null;
  closedAt: Date | null;
  delayedAt: Date | null;
  slaPauseMinutesIncrement: number;
}

/**
 * Compute the datetime side-effects of a ticket status change.
 * Does NOT write to the database — the caller applies the result.
 */
export function computeStatusTransition(
  currentStatusId: number,
  nextStatusId: number,
  currentDelayedAt: Date | null,
  currentSlaPauseMinutes: number
): StatusTransitionResult {
  const now = new Date();

  let resolvedAt: Date | null = null;
  let closedAt: Date | null = null;
  let delayedAt: Date | null = null;
  let slaPauseMinutesIncrement = 0;

  if (nextStatusId === STATUS_RESOLVED) {
    resolvedAt = now;
  }
  if (nextStatusId === STATUS_CLOSED) {
    closedAt = now;
  }
  if (nextStatusId === STATUS_DELAYED) {
    // Entering Delayed: stamp delayedAt to start pause clock
    delayedAt = now;
  }
  if (
    currentStatusId === STATUS_DELAYED &&
    nextStatusId !== STATUS_DELAYED &&
    currentDelayedAt != null
  ) {
    // Leaving Delayed: accumulate the paused minutes
    const pausedMs = now.getTime() - currentDelayedAt.getTime();
    slaPauseMinutesIncrement = Math.floor(pausedMs / 60_000);
    delayedAt = null;
  }

  return {
    resolvedAt,
    closedAt,
    delayedAt,
    slaPauseMinutesIncrement,
  };
}

/**
 * Resolve the display label for a ticket status id.
 * Hard-coded to match the seed data exactly.
 */
export function ticketStatusLabel(statusId: number): string {
  const labels: Record<number, string> = {
    [STATUS_NEW]: "New",
    2: "Assigned",
    3: "In Progress",
    4: "Pending",
    [STATUS_RESOLVED]: "Resolved",
    [STATUS_CLOSED]: "Closed",
    [STATUS_DELAYED]: "Delayed",
  };
  return labels[statusId] ?? String(statusId);
}
