import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { notifications } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  const { id } = await params;

  await db.update(notifications).set({ isRead: 1 }).where(
    and(
      eq(notifications.id, Number(id)),
      eq(notifications.employeeId, user.id)
    )
  );

  return NextResponse.json({ ok: true });
}
