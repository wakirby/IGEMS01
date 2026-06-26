import React from "react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { OnboardingProgress } from "./OnboardingProgress";
import type { OnboardingTaskData } from "@/lib/types";

export interface OnboardingDetailProps {
  instance: {
    id: string;
    employee: string;
    checklist: string;
    startedAt: string;
    tasks: OnboardingTaskData[];
  };
  canEdit: boolean;
  taskList?: React.ReactNode;
}

export function OnboardingDetail({ instance, taskList }: OnboardingDetailProps) {
  const completed = instance.tasks.filter((t) => t.done).length;

  return (
    <Card padded={false}>
      <CardHeader
        title={instance.employee}
        description={`Checklist: ${instance.checklist}`}
      />
      <CardBody>
        <div className="mb-[var(--space-4)]">
          <OnboardingProgress completed={completed} total={instance.tasks.length} />
        </div>
        {taskList}
      </CardBody>
    </Card>
  );
}
