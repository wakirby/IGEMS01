import type { SlaState } from "./types";
import { SLA_AT_RISK_THRESHOLD } from "./constants";

export interface SlaInput {
  createdAt: Date;
  /** Minutes already accumulated during Delayed pauses */
  slaPauseMinutes: number;
  /** When Delayed status was entered (if currently delayed) */
  delayedAt: Date | null;
  /** Response / resolution targets in hours */
  responseHours: number;
  resolutionHours: number;
  firstResponseAt: Date | null;
  resolvedAt: Date | null;
  now?: Date;
}

export interface SlaResult {
  elapsedMinutes: number;
  effectiveElapsedMinutes: number; // elapsed minus paused
  responseState: SlaState;
  resolutionState: SlaState;
  responseTargetAt: Date;
  resolutionTargetAt: Date;
  /** Fraction of the response/resolution budget consumed, 0–1 (capped at 1). */
  responsePercent: number;
  resolutionPercent: number;
}

/**
 * Compute SLA states for a ticket.
 *
 * Elapsed time = wall-clock minutes from creation to now,
 * minus accumulated pause minutes (from Delayed status periods).
 * If the ticket is currently Delayed (delayedAt != null and not yet resumed),
 * the ongoing pause delta is also subtracted.
 */
export function computeSla(input: SlaInput): SlaResult {
  const now = input.now ?? new Date();

  // Total wall-clock minutes since creation
  const wallMinutes = Math.floor(
    (now.getTime() - input.createdAt.getTime()) / 60_000
  );

  // Minutes currently paused by an active Delayed period
  const activePauseMinutes =
    input.delayedAt != null
      ? Math.floor((now.getTime() - input.delayedAt.getTime()) / 60_000)
      : 0;

  const totalPauseMinutes = input.slaPauseMinutes + activePauseMinutes;
  const effectiveElapsedMinutes = Math.max(
    0,
    wallMinutes - totalPauseMinutes
  );

  const responseTargetMinutes = input.responseHours * 60;
  const resolutionTargetMinutes = input.resolutionHours * 60;

  const responseTargetAt = new Date(
    input.createdAt.getTime() + responseTargetMinutes * 60_000
  );
  const resolutionTargetAt = new Date(
    input.createdAt.getTime() + resolutionTargetMinutes * 60_000
  );

  const responseState: SlaState = input.firstResponseAt
    ? "on_track" // response already given
    : classifySlaState(effectiveElapsedMinutes, responseTargetMinutes);

  const resolutionState: SlaState = input.resolvedAt
    ? "on_track" // resolved already
    : classifySlaState(effectiveElapsedMinutes, resolutionTargetMinutes);

  const responsePercent = input.firstResponseAt
    ? 1
    : Math.min(1, effectiveElapsedMinutes / responseTargetMinutes);
  const resolutionPercent = input.resolvedAt
    ? 1
    : Math.min(1, effectiveElapsedMinutes / resolutionTargetMinutes);

  return {
    elapsedMinutes: wallMinutes,
    effectiveElapsedMinutes,
    responseState,
    resolutionState,
    responseTargetAt,
    resolutionTargetAt,
    responsePercent,
    resolutionPercent,
  };
}

function classifySlaState(
  elapsedMinutes: number,
  targetMinutes: number
): SlaState {
  if (elapsedMinutes >= targetMinutes) return "breached";
  if (elapsedMinutes / targetMinutes >= SLA_AT_RISK_THRESHOLD) return "at_risk";
  return "on_track";
}

/**
 * Derive the worst-case SLA state from response + resolution states.
 * Used for the single badge on list views.
 */
export function worstSlaState(
  responseState: SlaState,
  resolutionState: SlaState
): SlaState {
  const rank: Record<SlaState, number> = {
    on_track: 0,
    at_risk: 1,
    breached: 2,
  };
  return rank[responseState] >= rank[resolutionState]
    ? responseState
    : resolutionState;
}
