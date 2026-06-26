"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { TicketFilters } from "@/components/tickets/TicketFilters";
import { TicketTable } from "@/components/tickets/TicketTable";
import { Pagination } from "@/components/shared/Pagination";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

// This page shells client-side filtering; data loading is via the
// URL-driven RSC — but for the filter controls we need a client wrapper.
export default function TicketsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [status, setStatus] = useState(searchParams.get("status") ?? "");
  const [priority, setPriority] = useState(searchParams.get("priority") ?? "");
  const [assignee, setAssignee] = useState(searchParams.get("assignee") ?? "");

  const handleChange = (
    next: Partial<{
      search: string;
      status: string;
      priority: string;
      assignee: string;
    }>
  ) => {
    if ("search" in next) setSearch(next.search ?? "");
    if ("status" in next) setStatus(next.status ?? "");
    if ("priority" in next) setPriority(next.priority ?? "");
    if ("assignee" in next) setAssignee(next.assignee ?? "");

    const params = new URLSearchParams();
    if (next.search ?? search) params.set("q", next.search ?? search);
    if (next.status ?? status) params.set("status", next.status ?? status);
    if (next.priority ?? priority) params.set("priority", next.priority ?? priority);
    if (next.assignee ?? assignee) params.set("assignee", next.assignee ?? assignee);
    router.push(`/tickets?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-[var(--space-6)]">
      <div className="flex items-center justify-between">
        <h1 className="text-[var(--text-2xl)] font-[var(--font-weight-bold)] text-[var(--color-text)]">
          IT Tickets
        </h1>
        <Link href="/tickets/new" tabIndex={-1}>
          <Button>New Ticket</Button>
        </Link>
      </div>

      <Card padded={false}>
        <CardHeader
          title="All Tickets"
          actions={
            <TicketFilters
              search={search}
              status={status}
              priority={priority}
              assignee={assignee}
              assignees={[]}
              onChange={handleChange}
            />
          }
        />
        <CardBody className="p-0">
          <p className="p-[var(--space-4)] text-[var(--text-sm)] text-[var(--color-text-muted)]">
            Apply filters above to load tickets.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
