import React from "react";
import { Avatar } from "@/components/ui/Avatar";
import { RelativeTime } from "@/components/shared/RelativeTime";
import { EmptyState } from "@/components/ui/EmptyState";

export interface TicketCommentListProps {
  comments: {
    id: string;
    author: string;
    body: string;
    createdAt: string;
    isInternal: boolean;
  }[];
}

export function TicketCommentList({ comments }: TicketCommentListProps) {
  if (comments.length === 0) {
    return <EmptyState title="No comments yet" />;
  }

  return (
    <div className="flex flex-col gap-[var(--space-4)]">
      {comments.map((c) => (
        <div
          key={c.id}
          className={`flex gap-[var(--space-3)] p-[var(--space-4)] rounded-[var(--radius-md)] border ${c.isInternal ? "border-[var(--color-warning)] bg-[var(--color-warning-bg)]" : "border-[var(--color-border)] bg-[var(--color-surface-raised)]"}`}
        >
          <Avatar name={c.author} size="sm" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-[var(--space-2)] mb-[var(--space-2)]">
              <span className="text-[var(--text-sm)] font-[var(--font-weight-medium)] text-[var(--color-text)]">
                {c.author}
              </span>
              {c.isInternal && (
                <span className="text-[var(--text-xs)] text-[var(--color-warning-fg)] bg-[var(--color-warning-bg)] px-[var(--space-2)] rounded-[var(--radius-full)]">
                  Internal
                </span>
              )}
              <RelativeTime value={c.createdAt} />
            </div>
            <p className="text-[var(--text-sm)] text-[var(--color-text)] whitespace-pre-wrap">
              {c.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
