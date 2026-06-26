"use client";

import React from "react";
import { FilterBar } from "@/components/shared/FilterBar";

export interface AssetFiltersProps {
  search: string;
  status: string;
  type: string;
  assignee: string;
  types: { value: string; label: string }[];
  assignees: { value: string; label: string }[];
  onChange: (
    next: Partial<{ search: string; status: string; type: string; assignee: string }>
  ) => void;
}

const STATUS_OPTIONS = [
  { value: "Available", label: "Available" },
  { value: "Assigned", label: "Assigned" },
  { value: "In Repair", label: "In Repair" },
  { value: "Retired", label: "Retired" },
];

export function AssetFilters({ search, status, type, assignee, types, assignees, onChange }: AssetFiltersProps) {
  return (
    <FilterBar
      searchPlaceholder="Search assets…"
      searchValue={search}
      onSearchChange={(v) => onChange({ search: v })}
      filters={[
        { name: "status", label: "Status", options: STATUS_OPTIONS, value: status, onChange: (v) => onChange({ status: v }) },
        { name: "type", label: "Type", options: types, value: type, onChange: (v) => onChange({ type: v }) },
        { name: "assignee", label: "Assignee", options: assignees, value: assignee, onChange: (v) => onChange({ assignee: v }) },
      ]}
    />
  );
}
