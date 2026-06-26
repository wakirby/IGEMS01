"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";

export interface ExportButtonProps {
  onExport: (format: "csv") => void | Promise<void>;
  disabled?: boolean;
}

export function ExportButton({ onExport, disabled }: ExportButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      await onExport("csv");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="secondary"
      size="sm"
      loading={loading}
      disabled={disabled || loading}
      onClick={handleClick}
    >
      Export CSV
    </Button>
  );
}
