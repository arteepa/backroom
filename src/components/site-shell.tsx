import Link from "next/link";
import type { ReactNode } from "react";
import { getSessionContext } from "@/lib/data";

export async function SiteShell({ children }: { children: ReactNode }) {
  const { profile } = await getSessionContext();

  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      <footer className="border-t border-border/50">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link className="font-medium text-text-muted hover:text-text" href="/">
            backroom
          </Link>
          <p>an operating system for physical spaces.</p>
          </nav>
        </div>
      </footer>
    </div>
  );
}
