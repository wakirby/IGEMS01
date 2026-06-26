import React from "react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SlaBadge } from "@/components/ui/SlaBadge";
import { RelativeTime } from "@/components/shared/RelativeTime";
import type { TicketFull } from "@/lib/types";

export interface TicketDetailProps {
  ticket: TicketFull;
  canManage: boolean;
  statusControl?: React.ReactNode;
  assignControl?: React.ReactNode;
}

export function TicketDetail({
  ticket,
  canManage,
  statusControl,
  assignControl,
}: TicketDetailProps) {
  return (
    <Card padded={false}>
      <CardHeader
        title={
          <span className="flex items-center gap-[var(--space-3)]">
            <span className="font-mono text-[var(--text-sm)] text-[var(--color-text-muted)]">
              {ticket.number}
            </span>
            <span>{ticket.subject}</span>
          </span>
        }
        actions={
          <div className="flex items-center gap-[var(--space-2)]">
            <Badge kind="ticket" value={ticket.status} />
            <Badge kind="priority" value={ticket.priority} />
            <SlaBadge state={ticket.sla} />
          </div>
        }
      />
      <CardBody>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--space-6)]">
          {/* Description */}
          <div className="lg:col-span-2">
            <h2 className="text-[var(--text-sm)] font-[var(--font-weight-semibold)] text-[var(--color-text)] mb-[var(--space-3)]">
              Description
            </h2>
            <p className="text-[var(--text-sm)] text-[var(--color-text)] whitespace-pre-wrap leading-[var(--leading-base)]">
              {ticket.description}
            </p>
          </div>

          {/* Meta */}
          <div className="flex flex-col gap-[var(--space-4)]">
            <dl className="text-[var(--text-sm)] space-y-[var(--space-3)]">
              <div>
                <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase tracking-wide">
                  Requested by
                </dt>
                <dd className="font-[var(--font-weight-medium)] text-[var(--color-text)] mt-0.5">
                  {ticket.requester}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase tracking-wide">
                  Category
                </dt>
                <dd className="mt-0.5">{ticket.categoryName}</dd>
              </div>
              {ticket.assignee && (
                <div>
                  <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase tracking-wide">
                    Assigned to
                  </dt>
                  <dd className="mt-0.5">{ticket.assignee}</dd>
                </div>
              )}
              <div>
                <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase tracking-wide">
                  Submitted
                </dt>
                <dd className="mt-0.5">
                  <RelativeTime value={ticket.createdAt} />
                </dd>
              </div>
            </dl>

            {canManage && (
              <div className="flex flex-col gap-[var(--space-3)] pt-[var(--space-3)] border-t border-[var(--color-border)]">
                {statusControl}
                {assignControl}
              </div>
            )}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
