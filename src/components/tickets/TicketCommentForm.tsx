"use client";

import React, { useRef } from "react";
import { useFormStatus } from "react-dom";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export interface TicketCommentFormProps {
  ticketId: string;
  action: (formData: FormData) => Promise<void>;
  canPostInternal?: boolean;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" loading={pending} disabled={pending}>
      Add Comment
    </Button>
  );
}

export function TicketCommentForm({
  ticketId,
  action,
  canPostInternal = false,
}: TicketCommentFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const handleAction = async (formData: FormData) => {
    await action(formData);
    formRef.current?.reset();
  };

  return (
    <form ref={formRef} action={handleAction} className="flex flex-col gap-[var(--space-3)]">
      <input type="hidden" name="ticketId" value={ticketId} />
      <FormField
        name="body"
        label="Comment"
        type="textarea"
        rows={4}
        placeholder="Type your comment…"
        required
      />
      {canPostInternal && (
        <label className="flex items-center gap-[var(--space-2)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
          <input type="checkbox" name="isInternal" value="true" className="h-4 w-4 rounded" />
          Internal note (visible to IT staff only)
        </label>
      )}
      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
