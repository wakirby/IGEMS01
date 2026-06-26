"use client";

import React from "react";
import { timeAgo, formatDateTime } from "@/lib/format";

export interface RelativeTimeProps {
  value: string;
}

export function RelativeTime({ value }: RelativeTimeProps) {
  return (
    <time
      dateTime={value}
      title={formatDateTime(value)}
      className="text-[var(--text-xs)] text-[var(--color-text-muted)]"
    >
      {timeAgo(value)}
    </time>
  );
}
