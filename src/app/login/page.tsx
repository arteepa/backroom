import { requestMagicLink } from "@/app/actions";
import { Alert } from "@/components/ui/alert";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField, Input } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; error?: string; next?: string; sent?: string }>;
}) {
  const params = await searchParams;

  return (
    <SiteShell>
      <div className="mx-auto max-w-md space-y-5">
        <div>
          <p className="text-sm font-semibold text-accent">Acceso</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Entra con magic link</h1>
          <p className="mt-3 text-text-muted">
            Usa el correo que el admin dio de alta. No hay registro público en el MVP.
          </p>
        </div>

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

        <Card>
          <CardHeader>
            <CardTitle>Solicitar link</CardTitle>
            <CardDescription>El link expira automáticamente por seguridad.</CardDescription>
          </CardHeader>
          <form action={requestMagicLink} className="space-y-4">
            <input name="next" type="hidden" value={params.next ?? "/"} />
            <FormField label="Correo">
              <Input autoComplete="email" name="email" placeholder="tu@correo.com" required type="email" />
            </FormField>
            <SubmitButton className="w-full" pendingLabel="Enviando...">
              Enviar magic link
            </SubmitButton>
          </form>
        </Card>
      </div>
    </SiteShell>
  );
}
