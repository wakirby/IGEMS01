import nodemailer from "nodemailer";

// Single shared transport instance
const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? "smtp.office365.com",
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: false, // STARTTLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/** Escape user-controlled values before interpolating into email HTML. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

/**
 * Send a transactional email.
 * Failures are logged but not re-thrown — email failure must not
 * break the main mutation path.
 */
export async function dispatchEmail(params: SendEmailParams): Promise<void> {
  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM ?? "noreply@example.com",
      to: Array.isArray(params.to) ? params.to.join(", ") : params.to,
      subject: params.subject,
      html: params.html,
      text: params.text,
    });
  } catch (err) {
    console.error("[email] failed to send email", err);
  }
}

// ---------------------------------------------------------------------------
// Typed email senders
// ---------------------------------------------------------------------------

export async function sendTicketCreatedEmail(opts: {
  to: string;
  ticketNumber: string;
  subject: string;
  submitter: string;
}): Promise<void> {
  const submitter = escapeHtml(opts.submitter);
  const subject = escapeHtml(opts.subject);
  const ticketNumber = escapeHtml(opts.ticketNumber);
  await dispatchEmail({
    to: opts.to,
    subject: `New ticket submitted: ${opts.ticketNumber}`,
    html: `<p>A new ticket has been submitted by <strong>${submitter}</strong>.</p>
<p><strong>${ticketNumber}</strong> — ${subject}</p>
<p>Please log in to IGEMS to view and action this ticket.</p>`,
    text: `New ticket ${opts.ticketNumber} — ${opts.subject} — submitted by ${opts.submitter}.`,
  });
}

export async function sendTicketAssignedEmail(opts: {
  to: string;
  ticketNumber: string;
  subject: string;
  assignee: string;
}): Promise<void> {
  const ticketNumber = escapeHtml(opts.ticketNumber);
  const subject = escapeHtml(opts.subject);
  const assignee = escapeHtml(opts.assignee);
  await dispatchEmail({
    to: opts.to,
    subject: `Your ticket has been assigned: ${opts.ticketNumber}`,
    html: `<p>Your ticket <strong>${ticketNumber}</strong> — ${subject} has been assigned to <strong>${assignee}</strong>.</p>`,
    text: `Ticket ${opts.ticketNumber} assigned to ${opts.assignee}.`,
  });
}

export async function sendTicketCommentEmail(opts: {
  to: string;
  ticketNumber: string;
  subject: string;
  author: string;
}): Promise<void> {
  const author = escapeHtml(opts.author);
  const ticketNumber = escapeHtml(opts.ticketNumber);
  const subject = escapeHtml(opts.subject);
  await dispatchEmail({
    to: opts.to,
    subject: `New comment on ticket: ${opts.ticketNumber}`,
    html: `<p><strong>${author}</strong> has added a comment to ticket <strong>${ticketNumber}</strong> — ${subject}.</p>`,
    text: `New comment on ticket ${opts.ticketNumber} by ${opts.author}.`,
  });
}
