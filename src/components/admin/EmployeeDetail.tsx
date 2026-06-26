import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export interface EmployeeDetailProps {
  employee: {
    id: string;
    name: string;
    email: string;
    jobTitle: string;
    department: string;
    status: string;
    roles: string[];
  };
}

export function EmployeeDetail({ employee }: EmployeeDetailProps) {
  return (
    <Card>
      <CardBody>
        <div className="flex flex-col gap-[var(--space-4)]">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[var(--text-xl)] font-[var(--font-weight-semibold)] text-[var(--color-text)]">
                {employee.name}
              </h2>
              <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">{employee.email}</p>
            </div>
            <Badge kind="employee" value={employee.status.toLowerCase()} />
          </div>

          <dl className="grid grid-cols-2 gap-x-[var(--space-6)] gap-y-[var(--space-2)]">
            <div>
              <dt className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-wide">Job Title</dt>
              <dd className="text-[var(--text-sm)] text-[var(--color-text)]">{employee.jobTitle}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-wide">Department</dt>
              <dd className="text-[var(--text-sm)] text-[var(--color-text)]">{employee.department}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-wide mb-1">Roles</dt>
              <dd className="flex flex-wrap gap-[var(--space-1)]">
                {employee.roles.length > 0
                  ? employee.roles.map((r) => (
                      <Badge key={r} kind="neutral" value={r} />
                    ))
                  : <span className="text-[var(--text-sm)] text-[var(--color-text-muted)]">No roles assigned</span>
                }
              </dd>
            </div>
          </dl>
        </div>
      </CardBody>
    </Card>
  );
}
