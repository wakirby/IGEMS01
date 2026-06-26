"use client";

import React from "react";
import { FilterBar } from "@/components/shared/FilterBar";

export interface KbFiltersProps {
  search: string;
  category: string;
  status: string;
  visibility: string;
  categories: { value: string; label: string }[];
  onChange: (
    next: Partial<{
      search: string;
      category: string;
      status: string;
      visibility: string;
    }>
  ) => void;
}

const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "active", label: "Active" },
  { value: "archive", label: "Archived" },
];

const VISIBILITY_OPTIONS = [
  { value: "All Staff", label: "All Staff" },
  { value: "Supervisors+", label: "Supervisors+" },
  { value: "IT Only", label: "IT Only" },
];

export function KbFilters({
  search,
  category,
  status,
  visibility,
  categories,
  onChange,
}: KbFiltersProps) {
  return (
    <FilterBar
      searchPlaceholder="Search articles…"
      searchValue={search}
      onSearchChange={(v) => onChange({ search: v })}
      filters={[
        {
          name: "category",
          label: "Category",
          options: categories,
          value: category,
          onChange: (v) => onChange({ category: v }),
        },
        {
          name: "status",
          label: "Status",
          options: STATUS_OPTIONS,
          value: status,
          onChange: (v) => onChange({ status: v }),
        },
        {
          name: "visibility",
          label: "Visibility",
          options: VISIBILITY_OPTIONS,
          value: visibility,
          onChange: (v) => onChange({ visibility: v }),
        },
      ]}
    />
  );
}
