"use client";

import React from "react";
import { FilterBar } from "@/components/shared/FilterBar";

export interface TicketFiltersProps {
  search: string;
  status: string;
  priority: string;
  assignee: string;
  assignees: { value: string; label: string }[];
  onChange: (
    next: Partial<{
      search: string;
      status: string;
      priority: string;
      assignee: string;
    }>
  ) => void;
}

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "assigned", label: "Assigned" },
  { value: "in_progress", label: "In Progress" },
  { value: "delayed", label: "Delayed" },
  { value: "pending", label: "Pending" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

const PRIORITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

export function TicketFilters({
  search,
  status,
  priority,
  assignee,
  assignees,
  onChange,
}: TicketFiltersProps) {
  return (
    <FilterBar
      searchPlaceholder="Search tickets…"
      searchValue={search}
      onSearchChange={(v) => onChange({ search: v })}
      filters={[
        {
          name: "status",
          label: "Status",
          options: STATUS_OPTIONS,
          value: status,
          onChange: (v) => onChange({ status: v }),
        },
        {
          name: "priority",
          label: "Priority",
          options: PRIORITY_OPTIONS,
          value: priority,
          onChange: (v) => onChange({ priority: v }),
        },
        {
          name: "assignee",
          label: "Assignee",
          options: assignees,
          value: assignee,
          onChange: (v) => onChange({ assignee: v }),
        },
      ]}
    />
  );
}
