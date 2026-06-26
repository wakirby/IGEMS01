import React from "react";
import { Table, TableHead, TableRow, TableCell } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/EmptyState";
import type { EmployeeStatus } from "@/lib/types";

export interface EmployeeTableProps {
  employees: {
    id: string;
    name: string;
    email: string;
    department: string;
    status: EmployeeStatus;
    roles: string[];
  }[];
}

export function EmployeeTable({ employees }: EmployeeTableProps) {
  if (employees.length === 0) {
    return <EmptyState title="No employees found" description="Try adjusting your search or filters." />;
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell as="th">Name</TableCell>
          <TableCell as="th">Email</TableCell>
          <TableCell as="th">Department</TableCell>
          <TableCell as="th">Roles</TableCell>
          <TableCell as="th">Status</TableCell>
        </TableRow>
      </TableHead>
      <tbody>
        {employees.map((e) => (
          <TableRow key={e.id} href={`/admin/employees/${e.id}`}>
            <TableCell>
              <div className="flex items-center gap-[var(--space-2)]">
                <Avatar name={e.name} size="sm" aria-hidden />
                <span className="font-[var(--font-weight-medium)]">{e.name}</span>
              </div>
            </TableCell>
            <TableCell><span className="text-[var(--color-text-muted)]">{e.email}</span></TableCell>
            <TableCell><span className="text-[var(--color-text-muted)]">{e.department}</span></TableCell>
            <TableCell>
              <div className="flex flex-wrap gap-1">
                {e.roles.map((r) => (
                  <span key={r} className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{r}</span>
                ))}
              </div>
            </TableCell>
            <TableCell>
              <Badge kind="employee" value={e.status.toLowerCase().replace(" ", "_")} label={e.status} />
            </TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
