import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { AppShell } from "@/components/layout/AppShell";
import { db } from "@/lib/db";
import { notifications } from "@/lib/db/schema";
import { eq, and, desc, sql } from "drizzle-orm";
import type { NotificationItem } from "@/lib/types";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  if (!user.id) redirect("/login");

  // Load recent notifications
  const notifRows = await db
    .select()
    .from(notifications)
    .where(eq(notifications.employeeId, user.id))
    .orderBy(desc(notifications.createdAt))
    .limit(20);

  const notificationItems: NotificationItem[] = notifRows.map((n) => ({
    id: String(n.id),
    title: n.message,
    href: n.ticketId ? `/tickets/${n.ticketId}` : undefined,
    createdAt: (n.createdAt as Date).toISOString(),
    read: n.isRead === 1,
  }));

  const unreadCount = notificationItems.filter((n) => !n.read).length;

  return (
    <AppShell user={user} notifications={notificationItems} unreadCount={unreadCount}>
      {children}
    </AppShell>
  );
}
