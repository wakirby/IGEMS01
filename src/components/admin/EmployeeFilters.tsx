"use client";

import React from "react";
import { FilterBar } from "@/components/shared/FilterBar";

export interface EmployeeFiltersProps {
  search: string;
  status: string;
  department: string;
  role: string;
  departments: { value: string; label: string }[];
  roles: { value: string; label: string }[];
  onChange: (next: Partial<{ search: string; status: string; department: string; role: string }>) => void;
}

const STATUS_OPTIONS = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
  { value: "On Leave", label: "On Leave" },
  { value: "Terminated", label: "Terminated" },
];

export function EmployeeFilters({ search, status, department, role, departments, roles, onChange }: EmployeeFiltersProps) {
  return (
    <FilterBar
      searchPlaceholder="Search employees…"
      searchValue={search}
      onSearchChange={(v) => onChange({ search: v })}
      filters={[
        { name: "status", label: "Status", options: STATUS_OPTIONS, value: status, onChange: (v) => onChange({ status: v }) },
        { name: "department", label: "Department", options: departments, value: department, onChange: (v) => onChange({ department: v }) },
        { name: "role", label: "Role", options: roles, value: role, onChange: (v) => onChange({ role: v }) },
      ]}
    />
  );
}
