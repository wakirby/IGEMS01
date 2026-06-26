"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";

export interface EntraSignInButtonProps {
  callbackUrl?: string;
}

export function EntraSignInButton({ callbackUrl = "/dashboard" }: EntraSignInButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    await signIn("microsoft-entra-id", { callbackUrl });
  };

  return (
    <Button variant="primary" fullWidth loading={loading} onClick={handleClick}>
      Sign in with Microsoft
    </Button>
  );
}
