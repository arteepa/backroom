import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionList({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("divide-y divide-border lg:divide-y-0", className)}
      {...props}
    />
  );
}

export function SectionListItem({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "py-5 first:pt-0 last:pb-0",
        "lg:rounded-xl lg:border lg:border-border lg:bg-surface lg:p-5 lg:shadow-sm lg:shadow-black/5",
        className,
      )}
      {...props}
    />
  );
}

export function SectionDivider({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-border", className)} />;
}

type ListRowProps = {
  title: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
  className?: string;
};

export function ListRow({ title, description, media, className }: ListRowProps) {
  return (
    <div className={cn("flex items-start gap-4", className)}>
      {media ? (
        <div className="flex size-12 shrink-0 items-center justify-center text-text">{media}</div>
      ) : null}
      <div className="min-w-0 flex-1 space-y-1">
        <div className="font-bold leading-6 text-text">{title}</div>
        {description ? <div className="text-sm leading-5 text-text-muted">{description}</div> : null}
      </div>
    </div>
  );
}

type ContentSectionProps = {
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function ContentSection({ title, description, children, className }: ContentSectionProps) {
  return (
    <section
      className={cn(
        "py-5 lg:rounded-xl lg:border lg:border-border lg:bg-surface lg:p-5 lg:shadow-sm lg:shadow-black/5",
        className,
      )}
    >
      {title || description ? (
        <div className="mb-4 space-y-1">
          {title ? <h2 className="text-xl font-bold leading-7 text-text">{title}</h2> : null}
          {description ? <p className="text-sm leading-5 text-text-muted">{description}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
