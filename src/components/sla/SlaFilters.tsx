"use client";

import React from "react";
import { DateRangePicker } from "@/components/shared/DateRangePicker";
import { FilterBar } from "@/components/shared/FilterBar";

export interface SlaFiltersProps {
  range: { from: string; to: string };
  priority: string;
  scope: string;
  department: string;
  technician: string;
  departments: { value: string; label: string }[];
  technicians: { value: string; label: string }[];
  onChange: (
    next: Partial<{
      range: { from: string; to: string };
      priority: string;
      scope: string;
      department: string;
      technician: string;
    }>
  ) => void;
}

const PRIORITY_OPTIONS = [
  { value: "1", label: "Low" },
  { value: "2", label: "Medium" },
  { value: "3", label: "High" },
  { value: "4", label: "Critical" },
];

const SCOPE_OPTIONS = [
  { value: "all", label: "All tickets" },
  { value: "open", label: "Open only" },
  { value: "closed", label: "Closed only" },
];

export function SlaFilters({
  range,
  priority,
  scope,
  department,
  technician,
  departments,
  technicians,
  onChange,
}: SlaFiltersProps) {
  return (
    <div className="flex flex-col gap-[var(--space-3)]">
      <DateRangePicker value={range} onChange={(r) => onChange({ range: r })} />
      <FilterBar
        searchPlaceholder=""
        searchValue=""
        onSearchChange={() => {}}
        filters={[
          { name: "priority", label: "Priority", options: PRIORITY_OPTIONS, value: priority, onChange: (v) => onChange({ priority: v }) },
          { name: "scope", label: "Scope", options: SCOPE_OPTIONS, value: scope, onChange: (v) => onChange({ scope: v }) },
          { name: "department", label: "Department", options: departments, value: department, onChange: (v) => onChange({ department: v }) },
          { name: "technician", label: "Technician", options: technicians, value: technician, onChange: (v) => onChange({ technician: v }) },
        ]}
      />
    </div>
  );
}
