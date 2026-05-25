import type { ReactNode } from "react";

export function EmptyState({
  action,
  description,
  title,
}: {
  action?: ReactNode;
  description: string;
  title: string;
}) {
  return (
    <div className="rounded-xl border border-dashed border-border-strong bg-surface/70 p-6 text-center">
      <h2 className="text-lg font-bold text-text">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-5 text-text-muted">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
