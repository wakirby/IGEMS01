import { getSessionUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { ticketCategories, ticketPriorities } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { TicketForm } from "@/components/tickets/TicketForm";
import { createTicket } from "../actions";
import type { Priority } from "@/lib/types";

export default async function NewTicketPage() {
  await getSessionUser();

  const categories = await db
    .select({ id: ticketCategories.id, name: ticketCategories.name })
    .from(ticketCategories)
    .where(eq(ticketCategories.isActive, 1));

  const priorities = await db
    .select({ id: ticketPriorities.id, name: ticketPriorities.name })
    .from(ticketPriorities)
    .where(eq(ticketPriorities.isActive, 1))
    .orderBy(ticketPriorities.sortOrder);

  const priorityNameMap: Record<string, Priority> = {
    Low: "low",
    Medium: "medium",
    High: "high",
    Critical: "critical",
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)] mb-[var(--space-6)]">
        Submit New Ticket
      </h1>
      <TicketForm
        categories={categories.map((c) => ({
          value: String(c.id),
          label: c.name,
        }))}
        priorities={priorities.map((p) => ({
          value: priorityNameMap[p.name] ?? "medium",
          label: p.name,
        }))}
        action={createTicket}
      />
    </div>
  );
}
