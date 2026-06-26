import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { tickets, employees, ticketPriorities, ticketStatuses, ticketCategories } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { toCsv, csvResponse } from "@/lib/csv";
import { formatDateTime } from "@/lib/format";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rows = await db
    .select({
      ticketNumber: tickets.ticketNumber,
      subject: tickets.subject,
      status: ticketStatuses.name,
      priority: ticketPriorities.name,
      category: ticketCategories.name,
      createdAt: tickets.createdAt,
      resolvedAt: tickets.resolvedAt,
    })
    .from(tickets)
    .leftJoin(ticketStatuses, eq(ticketStatuses.id, tickets.statusId))
    .leftJoin(ticketPriorities, eq(ticketPriorities.id, tickets.priorityId))
    .leftJoin(ticketCategories, eq(ticketCategories.id, tickets.categoryId))
    .limit(5000);

  const headers = ["Ticket Number", "Subject", "Status", "Priority", "Category", "Created At", "Resolved At"];
  const data = rows.map((r) => [
    r.ticketNumber,
    r.subject,
    r.status ?? "",
    r.priority ?? "",
    r.category ?? "",
    formatDateTime(r.createdAt as Date),
    r.resolvedAt ? formatDateTime(r.resolvedAt as Date) : "",
  ]);

  const csv = toCsv(headers, data);
  return csvResponse("tickets-export.csv", csv);
}
