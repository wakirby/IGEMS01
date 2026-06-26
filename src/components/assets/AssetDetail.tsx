import React from "react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { AssetStatus } from "@/lib/types";

export interface AssetDetailProps {
  asset: {
    id: string;
    tag: string;
    name: string;
    type: string;
    status: AssetStatus;
    remote: boolean;
    notes?: string;
    assignee?: string;
  };
  canManage: boolean;
  statusControl?: React.ReactNode;
  assignModal?: React.ReactNode;
}

export function AssetDetail({ asset, canManage, statusControl, assignModal }: AssetDetailProps) {
  return (
    <Card padded={false}>
      <CardHeader
        title={<span className="font-mono">{asset.tag}</span>}
        actions={<Badge kind="asset" value={asset.status} />}
      />
      <CardBody>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--space-6)]">
          <div className="lg:col-span-2">
            <dl className="grid grid-cols-2 gap-[var(--space-4)] text-[var(--text-sm)]">
              <div>
                <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase">Name</dt>
                <dd className="mt-0.5 font-[var(--font-weight-medium)]">{asset.name}</dd>
              </div>
              <div>
                <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase">Type</dt>
                <dd className="mt-0.5">{asset.type}</dd>
              </div>
              <div>
                <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase">Assigned To</dt>
                <dd className="mt-0.5">{asset.assignee ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase">Remote</dt>
                <dd className="mt-0.5">{asset.remote ? "Yes" : "No"}</dd>
              </div>
              {asset.notes && (
                <div className="col-span-2">
                  <dt className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase">Notes</dt>
                  <dd className="mt-0.5 whitespace-pre-wrap">{asset.notes}</dd>
                </div>
              )}
            </dl>
          </div>
          {canManage && (
            <div className="flex flex-col gap-[var(--space-3)]">
              {statusControl}
              {assignModal}
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
