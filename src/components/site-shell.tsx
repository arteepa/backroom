import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { getActiveSpace, getSessionContext } from "@/lib/data";
import { isLocalMode } from "@/lib/env";
import { getSpacePath } from "@/lib/routes";
import { cn } from "@/lib/utils";

export async function SiteShell({
  children,
  hideAdminButton = false,
}: {
  children: ReactNode;
  hideAdminButton?: boolean;
}) {
  const [{ profile }, space] = await Promise.all([getSessionContext(), getActiveSpace()]);
  const localMode = isLocalMode();
  const spacePath = getSpacePath(space);

  return (
    <div className="flex min-h-screen flex-col">
      {profile?.role === "admin" && !hideAdminButton ? (
        <ButtonLink
          aria-label="Ir al panel admin"
          className={cn(
            "fixed right-3 z-50 w-fit !min-h-7 !rounded-full !border-border/70 !bg-surface/90 !px-2.5 !text-xs font-medium text-text-muted shadow-sm backdrop-blur hover:text-text sm:right-4 lg:right-6",
            localMode ? "top-20 sm:top-16" : "top-3 sm:top-4 lg:top-6",
          )}
          href="/admin"
          size="sm"
          variant="ghost"
        >
          Admin
        </ButtonLink>
      ) : null}
      {localMode ? (
        <div className="border-b border-warning/20 bg-warning-subtle">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 text-sm text-text sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>
              <span className="font-semibold">Modo demo local</span>
              {profile ? ` · ${profile.name} (${profile.role})` : " · sin perfil activo"}
            </p>
            <Link className="font-semibold text-primary hover:text-primary-hover" href="/login">
              Cambiar perfil
            </Link>
          </div>
        </div>
      ) : null}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
