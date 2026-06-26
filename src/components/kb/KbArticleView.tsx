import React from "react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { KbStatusBadge } from "@/components/ui/KbStatusBadge";
import { RelativeTime } from "@/components/shared/RelativeTime";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";
import type { ContentStatus } from "@/lib/types";

export interface KbArticleViewProps {
  article: {
    title: string;
    body: string;
    category: string;
    status: ContentStatus;
    tags: string[];
    sources?: { label: string; url: string }[];
    updatedAt: string;
  };
}

export function KbArticleView({ article }: KbArticleViewProps) {
  return (
    <Card padded={false}>
      <CardHeader
        title={<h1 className="text-[var(--text-xl)] font-[var(--font-weight-bold)]">{article.title}</h1>}
        description={
          <div className="flex items-center gap-[var(--space-3)] mt-[var(--space-1)]">
            <KbStatusBadge status={article.status} />
            <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
              {article.category}
            </span>
            <RelativeTime value={article.updatedAt} />
          </div>
        }
      />
      <CardBody>
        <MarkdownRenderer content={article.body} />

        {article.tags.length > 0 && (
          <div className="mt-[var(--space-6)] flex flex-wrap gap-[var(--space-2)]">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-[var(--text-xs)] px-[var(--space-2)] py-0.5 bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] rounded-[var(--radius-full)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {article.sources && article.sources.length > 0 && (
          <div className="mt-[var(--space-6)] border-t border-[var(--color-border)] pt-[var(--space-4)]">
            <h2 className="text-[var(--text-sm)] font-[var(--font-weight-semibold)] text-[var(--color-text)] mb-[var(--space-2)]">
              Sources
            </h2>
            <ul className="flex flex-col gap-[var(--space-1)]">
              {article.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[var(--text-sm)] text-[var(--color-primary)] hover:underline"
                  >
                    {s.label || s.url}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
