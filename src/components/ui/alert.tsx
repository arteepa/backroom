import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AlertTone = "info" | "success" | "warning" | "danger";

const toneClasses: Record<AlertTone, string> = {
  info: "border-info/30 bg-info-subtle text-text",
  success: "border-success/30 bg-success-subtle text-text",
  warning: "border-warning/30 bg-warning-subtle text-text",
  danger: "border-danger/30 bg-danger-subtle text-text",
};

export function Alert({
  children,
  className,
  tone = "info",
  title,
}: {
  children: ReactNode;
  className?: string;
  tone?: AlertTone;
  title: string;
}) {
  return (
    <div className={cn("rounded-xl border p-4", toneClasses[tone], className)}>
      <p className="font-semibold text-text">{title}</p>
      <div className="mt-1 text-sm leading-5 text-text-muted">{children}</div>
    </div>
  );
}
