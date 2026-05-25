import Link from "next/link";
import type { ReactNode } from "react";
import { getSessionContext } from "@/lib/data";

export async function SiteShell({ children }: { children: ReactNode }) {
  const { profile } = await getSessionContext();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border/80 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link className="text-lg font-bold tracking-tight text-text" href="/">
            backroom
          </Link>
          <nav className="flex items-center gap-2 text-sm font-semibold text-text-muted">
            <Link className="rounded-xl px-3 py-2 hover:bg-surface-muted hover:text-text" href="/">
              Espacio
            </Link>
            {profile ? (
              <>
                <Link className="rounded-xl px-3 py-2 hover:bg-surface-muted hover:text-text" href="/request">
                  Solicitar
                </Link>
                {profile.role === "admin" ? (
                  <Link className="rounded-xl px-3 py-2 hover:bg-surface-muted hover:text-text" href="/admin">
                    Admin
                  </Link>
                ) : null}
              </>
            ) : (
              <Link className="rounded-xl px-3 py-2 hover:bg-surface-muted hover:text-text" href="/login">
                Entrar
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
