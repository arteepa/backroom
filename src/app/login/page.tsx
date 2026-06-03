import { localSignIn, requestMagicLink } from "@/app/actions";
import { Alert } from "@/components/ui/alert";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField, Input } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { isLocalMode } from "@/lib/env";
import { getLocalPersonas } from "@/lib/local-store";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; error?: string; next?: string; sent?: string }>;
}) {
  const params = await searchParams;
  const localMode = isLocalMode();
  const localPersonas = localMode ? await getLocalPersonas() : [];

  return (
    <SiteShell>
      <div className="mx-auto max-w-md space-y-5">
        <div>
          <p className="text-sm font-semibold text-accent">Acceso</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-text">Oficina Estudio</h1>
          <p className="mt-3 text-text-muted">
            Entra con tu correo.
          </p>
        </div>

        {localMode ? (
          <Alert title="Modo demo local" tone="info">
            Elige un perfil para probar la app sin magic links ni Supabase.
          </Alert>
        ) : null}

        {params.sent === "1" ? (
          <Alert title="Revisa tu correo" tone="success">
            Enviamos un link de acceso a {params.email}. Ábrelo en este mismo navegador para continuar.
          </Alert>
        ) : null}

        {params.error ? (
          <Alert title="No pudimos enviar el link" tone="danger">
            {params.error}
          </Alert>
        ) : null}

        {localMode ? (
          <div className="space-y-3">
            {localPersonas.map((persona) => (
              <form action={localSignIn} key={persona.id}>
                <input name="personaId" type="hidden" value={persona.id} />
                <input name="next" type="hidden" value={params.next ?? (persona.role === "admin" ? "/admin" : "/")} />
                <SubmitButton className="w-full justify-between" pendingLabel="Entrando..." variant={persona.role === "admin" ? "primary" : "secondary"}>
                  <span>Entrar como {persona.name}</span>
                  <span className="text-xs opacity-80">{persona.role}</span>
                </SubmitButton>
              </form>
            ))}
          </div>
        ) : (
          <form action={requestMagicLink} className="space-y-4">
            <input name="next" type="hidden" value={params.next ?? "/"} />

              <Input autoComplete="email" name="email" placeholder="tu@correo.com" required type="email" />

            <SubmitButton className="w-full" pendingLabel="Enviando...">
              Enviar link de acceso
            </SubmitButton>
          </form>
        )}

      </div>
    </SiteShell>
  );
}
