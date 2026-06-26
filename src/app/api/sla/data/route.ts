import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { tickets } from "@/lib/db/schema";
import { inArray } from "drizzle-orm";
import { computeSla, worstSlaState } from "@/lib/sla";
import type { SlaState } from "@/lib/types";

import { ROLE_IT_STAFF } from "@/lib/constants";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.maxRoleId < ROLE_IT_STAFF)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const openTickets = await db
    .select({
      id: tickets.id,
      ticketNumber: tickets.ticketNumber,
      createdAt: tickets.createdAt,
      slaPauseMinutes: tickets.slaPauseMinutes,
      delayedAt: tickets.delayedAt,
      firstResponseAt: tickets.firstResponseAt,
      resolvedAt: tickets.resolvedAt,
    })
    .from(tickets)
    .where(inArray(tickets.statusId, [1, 2, 3, 7]))
    .limit(500);

  const result = openTickets.map((t) => {
    const sla = computeSla({
      createdAt: t.createdAt as Date,
      slaPauseMinutes: t.slaPauseMinutes ?? 0,
      delayedAt: t.delayedAt as Date | null,
      responseHours: 4,
      resolutionHours: 24,
      firstResponseAt: t.firstResponseAt as Date | null,
      resolvedAt: t.resolvedAt as Date | null,
    });
    return {
      id: t.id,
      ticketNumber: t.ticketNumber,
      state: worstSlaState(sla.responseState, sla.resolutionState) as SlaState,
      responsePercent: sla.responsePercent,
      resolutionPercent: sla.resolutionPercent,
    };
  });

  const counts = {
    on_track: result.filter((r) => r.state === "on_track").length,
    at_risk: result.filter((r) => r.state === "at_risk").length,
    breached: result.filter((r) => r.state === "breached").length,
  };

  return NextResponse.json({ tickets: result, counts });
}
