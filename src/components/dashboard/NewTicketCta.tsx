import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export interface NewTicketCtaProps {}

export function NewTicketCta(_props: NewTicketCtaProps) {
  return (
    <Link href="/tickets/new" tabIndex={-1}>
      <Button variant="primary">New Ticket</Button>
    </Link>
  );
}
