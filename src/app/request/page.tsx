import { redirect } from "next/navigation";
import { createBookingRequest } from "@/app/actions";
import { Alert } from "@/components/ui/alert";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PriceDisplay } from "@/components/ui/display";
import { FormField, Input, Textarea } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { getActiveSpace, getSessionContext } from "@/lib/data";
import { getTodayDateInput } from "@/lib/utils";

export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ profile }, space, params] = await Promise.all([getSessionContext(), getActiveSpace(), searchParams]);

  if (!profile) {
    redirect("/login?next=/request");
  }

  const defaultDate = getTodayDateInput(space.timezone);

  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <p className="text-sm font-semibold text-accent">Solicitud de reserva</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Pedir {space.name}</h1>
          <p className="mt-3 text-text-muted">
            Tu solicitud queda como Pending approval. El admin confirma o rechaza antes de que la fecha quede reservada.
          </p>
        </div>

        {params.error ? (
          <Alert title="No pudimos crear la solicitud" tone="danger">
            {params.error}
          </Alert>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle>Datos de la solicitud</CardTitle>
            <CardDescription>Usamos tu perfil guardado para reducir preguntas repetidas.</CardDescription>
          </CardHeader>
          <form action={createBookingRequest} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface-muted p-4">
                <p className="text-sm font-semibold text-text-muted">Nombre</p>
                <p className="mt-1 font-bold text-text">{profile.name}</p>
              </div>
              <div className="rounded-xl border border-border bg-surface-muted p-4">
                <p className="text-sm font-semibold text-text-muted">Contacto</p>
                <p className="mt-1 font-bold text-text">{profile.whatsappContact ?? profile.email}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                helper="Puedes pedir hoy si el día sigue disponible. La primera versión usa reservas de día completo."
                label="Fecha"
              >
                <Input defaultValue={defaultDate} min={defaultDate} name="bookingDate" required type="date" />
              </FormField>
              <div className="rounded-xl border border-border bg-surface-muted p-4">
                <PriceDisplay amount={space.pricing.amount} currency={space.pricing.currency} label={space.pricing.label} />
              </div>
            </div>

            <FormField helper="Opcional. Agrega algo útil para el admin." label="Nota">
              <Textarea name="note" placeholder="Ej. Voy a grabar una entrevista corta." />
            </FormField>

            <Alert title="Qué pasa después" tone="info">
              La fecha no queda bloqueada para todos hasta que el admin acepte la solicitud. Puedes revisar el estado desde tu página de reserva.
            </Alert>

            <SubmitButton className="w-full" pendingLabel="Creando...">
              Crear solicitud
            </SubmitButton>
          </form>
        </Card>
      </div>
    </SiteShell>
  );
}
