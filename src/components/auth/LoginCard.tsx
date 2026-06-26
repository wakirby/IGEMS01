import React from "react";
import { Card, CardBody } from "@/components/ui/Card";
import { EntraSignInButton } from "./EntraSignInButton";
import { DevUserPicker } from "./DevUserPicker";

export interface LoginCardProps {
  devBypassEnabled: boolean;
  devUsers?: { id: string; label: string }[];
}

export function LoginCard({ devBypassEnabled, devUsers = [] }: LoginCardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-surface)] px-[var(--space-4)]">
      <div className="w-full max-w-sm">
        <div className="text-center mb-[var(--space-8)]">
          <h1 className="text-[var(--text-3xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">
            IGEMS
          </h1>
          <p className="mt-[var(--space-2)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
            IT Governance & Employee Management System
          </p>
        </div>
        <Card>
          <CardBody className="flex flex-col gap-[var(--space-4)]">
            <EntraSignInButton />
            {devBypassEnabled && devUsers.length > 0 && (
              <>
                <div className="flex items-center gap-[var(--space-3)]">
                  <hr className="flex-1 border-[var(--color-border)]" />
                  <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">DEV</span>
                  <hr className="flex-1 border-[var(--color-border)]" />
                </div>
                <DevUserPicker users={devUsers} />
              </>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
