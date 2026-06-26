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
  await dispatchEmail({
    to: opts.to,
    subject: `New ticket submitted: ${opts.ticketNumber}`,
    html: `<p>A new ticket has been submitted by <strong>${opts.submitter}</strong>.</p>
<p><strong>${opts.ticketNumber}</strong> — ${opts.subject}</p>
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
  await dispatchEmail({
    to: opts.to,
    subject: `Your ticket has been assigned: ${opts.ticketNumber}`,
    html: `<p>Your ticket <strong>${opts.ticketNumber}</strong> — ${opts.subject} has been assigned to <strong>${opts.assignee}</strong>.</p>`,
    text: `Ticket ${opts.ticketNumber} assigned to ${opts.assignee}.`,
  });
}

export async function sendTicketCommentEmail(opts: {
  to: string;
  ticketNumber: string;
  subject: string;
  author: string;
}): Promise<void> {
  await dispatchEmail({
    to: opts.to,
    subject: `New comment on ticket: ${opts.ticketNumber}`,
    html: `<p><strong>${opts.author}</strong> has added a comment to ticket <strong>${opts.ticketNumber}</strong> — ${opts.subject}.</p>`,
    text: `New comment on ticket ${opts.ticketNumber} by ${opts.author}.`,
  });
}
