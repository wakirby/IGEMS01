import React from "react";

export interface MarkdownRendererProps {
  content: string;
}

/**
 * Basic Markdown renderer without external dependencies.
 * Handles headings, bold, italic, code, links, lists, and horizontal rules.
 * External links get rel="noreferrer noopener".
 */
export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const html = parseMarkdown(content);
  return (
    <div
      className="prose-igems text-[var(--text-base)] text-[var(--color-text)] leading-[var(--leading-base)]"
      // Content is sanitised via parseMarkdown — no user HTML is passed through
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function parseMarkdown(md: string): string {
  let html = md
    // Escape existing HTML
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Headings
    .replace(/^###### (.+)$/gm, "<h6>$1</h6>")
    .replace(/^##### (.+)$/gm, "<h5>$1</h5>")
    .replace(/^#### (.+)$/gm, "<h4>$1</h4>")
    .replace(/^### (.+)$/gm, '<h3 style="font-size:var(--text-lg);font-weight:var(--font-weight-semibold);margin:1em 0 0.5em">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 style="font-size:var(--text-xl);font-weight:var(--font-weight-bold);margin:1em 0 0.5em">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 style="font-size:var(--text-2xl);font-weight:var(--font-weight-bold);margin:1em 0 0.5em">$1</h1>')
    // Bold / italic
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    // Inline code
    .replace(/`([^`]+)`/g, '<code style="font-family:var(--font-mono);background:var(--color-surface-elevated);padding:0.1em 0.3em;border-radius:var(--radius-sm)">$1</code>')
    // Links — external links get noreferrer
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, text, href) => {
      const isExternal = href.startsWith("http");
      return `<a href="${href}" style="color:var(--color-primary)"${isExternal ? ' rel="noreferrer noopener" target="_blank"' : ""}>${text}</a>`;
    })
    // Unordered lists
    .replace(/^\s*[-*] (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/g, "<ul style=\"padding-left:1.5em;margin:0.5em 0\">$&</ul>")
    // Horizontal rule
    .replace(/^---$/gm, "<hr style=\"border:none;border-top:1px solid var(--color-border);margin:1em 0\">")
    // Paragraphs — wrap double newlines
    .replace(/\n\n+/g, "</p><p>")
    .replace(/\n/g, "<br>");

  return `<p style="margin:0">${html}</p>`;
}
