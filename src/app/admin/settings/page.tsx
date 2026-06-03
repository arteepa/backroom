import { redirect } from "next/navigation";
import { updateSpaceSettings } from "@/app/actions";
import { Alert } from "@/components/ui/alert";
import { ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField, Input, Select, Textarea } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { getActiveSpace, getSessionContext } from "@/lib/data";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const [{ profile }, space, params] = await Promise.all([getSessionContext(), getActiveSpace(), searchParams]);

  if (!profile) {
    redirect("/login?next=/admin/settings");
  }

  if (profile.role !== "admin") {
    redirect("/");
  }

  return (
    <SiteShell hideAdminButton>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-accent">Admin</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Settings del espacio</h1>
            <p className="mt-3 text-text-muted">Edita contenido público, dirección privada, precio y WhatsApp.</p>
          </div>
          <ButtonLink href="/admin" variant="secondary">
            Volver
          </ButtonLink>
        </div>

        {params.saved ? (
          <Alert title="Settings guardados" tone="success">
            La página pública y futuras solicitudes usarán estos datos.
          </Alert>
        ) : null}

        {params.error ? (
          <Alert title="No pudimos guardar" tone="danger">
            {params.error}
          </Alert>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle>Espacio y oferta activa</CardTitle>
            <CardDescription>Las reservas guardan snapshot del precio para no reescribir historial.</CardDescription>
          </CardHeader>
          <form action={updateSpaceSettings} className="space-y-5">
            <FormField label="Nombre">
              <Input defaultValue={space.name} name="name" required />
            </FormField>
            <FormField label="Descripción">
              <Textarea defaultValue={space.description} name="description" required />
            </FormField>
            <FormField label="Qué incluye">
              <Textarea defaultValue={space.includedAmenities} name="includedAmenities" required />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Ubicación pública">
                <Input defaultValue={space.publicLocation} name="publicLocation" required />
              </FormField>
              <FormField label="Zona horaria">
                <Input defaultValue={space.timezone} name="timezone" required />
              </FormField>
            </div>
            <FormField helper="Sólo se muestra en reservas aprobadas." label="Dirección privada">
              <Input defaultValue={space.privateAddress} name="privateAddress" required />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField label="Etiqueta de precio">
                <Input defaultValue={space.pricing.label} name="activePricingLabel" required />
              </FormField>
              <FormField label="Precio">
                <Input defaultValue={space.pricing.amount} min="0" name="activePricingAmount" required step="0.01" type="number" />
              </FormField>
              <FormField label="Moneda">
                <Select defaultValue={space.pricing.currency} name="activePricingCurrency">
                  <option value="MXN">MXN</option>
                  <option value="USD">USD</option>
                  <option value="BTC">BTC</option>
                </Select>
              </FormField>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Etiqueta WhatsApp">
                <Input defaultValue={space.whatsapp.contactLabel} name="whatsappContactLabel" required />
              </FormField>
              <FormField label="Teléfono WhatsApp">
                <Input defaultValue={space.whatsapp.phone} name="whatsappPhone" required />
              </FormField>
            </div>
            <FormField label="Mensaje prellenado">
              <Input defaultValue={space.whatsapp.prefilledMessage} name="whatsappPrefilledMessage" required />
            </FormField>
            <SubmitButton className="w-full" pendingLabel="Guardando...">
              Guardar settings
            </SubmitButton>
          </form>
        </Card>
      </div>
    </SiteShell>
  );
}
