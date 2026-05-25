"use client";

import { useFormStatus } from "react-dom";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

type SubmitButtonProps = Omit<ComponentProps<typeof Button>, "loading" | "type"> & {
  pendingLabel?: string;
};

export function SubmitButton({ children, disabled, pendingLabel, ...props }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button disabled={disabled} loading={pending} loadingLabel={pendingLabel} type="submit" {...props}>
      {children}
    </Button>
  );
}
