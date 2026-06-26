import React from "react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { OffboardingProgress } from "./OffboardingProgress";
import { formatDate } from "@/lib/format";
import type { OnboardingTaskData } from "@/lib/types";

export interface OffboardingDetailProps {
  instance: {
    id: string;
    employee: string;
    checklist: string;
    startedAt: string;
    departureDate?: string;
    tasks: OnboardingTaskData[];
  };
  canEdit: boolean;
  taskList?: React.ReactNode;
}

export function OffboardingDetail({ instance, taskList }: OffboardingDetailProps) {
  const completed = instance.tasks.filter((t) => t.done).length;
  return (
    <Card padded={false}>
      <CardHeader
        title={instance.employee}
        description={
          <span>
            Checklist: {instance.checklist}
            {instance.departureDate && ` · Departure: ${formatDate(instance.departureDate)}`}
          </span>
        }
      />
      <CardBody>
        <div className="mb-[var(--space-4)]">
          <OffboardingProgress completed={completed} total={instance.tasks.length} />
        </div>
        {taskList}
      </CardBody>
    </Card>
  );
}
