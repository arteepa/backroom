import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

export function FormField({
  children,
  error,
  helper,
  label,
}: {
  children: ReactNode;
  error?: string;
  helper?: string;
  label: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-text">{label}</span>
      {helper ? <span className="block text-sm leading-5 text-text-muted">{helper}</span> : null}
      {children}
      {error ? <span className="block text-sm font-medium text-danger">{error}</span> : null}
    </label>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "min-h-11 w-full rounded-xl border border-border bg-surface px-3 text-base text-text shadow-sm outline-none transition placeholder:text-text-subtle focus:border-focus focus:ring-2 focus:ring-focus/20 disabled:bg-surface-muted disabled:text-text-muted",
        className,
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "min-h-11 w-full rounded-xl border border-border bg-surface px-3 text-base text-text shadow-sm outline-none transition focus:border-focus focus:ring-2 focus:ring-focus/20 disabled:bg-surface-muted disabled:text-text-muted",
        className,
      )}
      {...props}
    />
  );
}

export function Checkbox({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "size-5 rounded border-border bg-surface text-primary outline-none transition focus:ring-2 focus:ring-focus/20",
        className,
      )}
      type="checkbox"
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-xl border border-border bg-surface px-3 py-3 text-base text-text shadow-sm outline-none transition placeholder:text-text-subtle focus:border-focus focus:ring-2 focus:ring-focus/20 disabled:bg-surface-muted disabled:text-text-muted",
        className,
      )}
      {...props}
    />
  );
}
