import { db } from "./db";
import { notifications, widgetNotifications } from "./db/schema";

interface NotifyParams {
  employeeId: number;
  ticketId?: number;
  message: string;
}

/**
 * Write a per-employee notification row.
 * Failures are logged but do not propagate — notification failures
 * must not break the main mutation path.
 */
export async function notify(params: NotifyParams): Promise<void> {
  try {
    await db.insert(notifications).values({
      employeeId: params.employeeId,
      ticketId: params.ticketId,
      message: params.message,
    });
  } catch (err) {
    console.error("[notify] failed to write notification", err);
  }
}

interface WidgetNotifyParams {
  ticketId?: number;
  message: string;
}

/**
 * Write a widget (broadcast) notification row.
 */
export async function widgetNotify(params: WidgetNotifyParams): Promise<void> {
  try {
    await db.insert(widgetNotifications).values({
      ticketId: params.ticketId,
      message: params.message,
    });
  } catch (err) {
    console.error("[widgetNotify] failed to write widget notification", err);
  }
}
