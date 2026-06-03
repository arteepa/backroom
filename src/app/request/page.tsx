import { redirect } from "next/navigation";
import { createBookingRequest } from "@/app/actions";
import { DateSelector, getDateSelectorWeek } from "@/components/date-selector";
import { Alert } from "@/components/ui/alert";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card } from "@/components/ui/card";
import { FormField, Textarea } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { getActiveSpace, getBookingDateAvailability, getSessionContext } from "@/lib/data";
import { formatMoney, getTodayDateInput } from "@/lib/utils";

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
  const weekDates = getDateSelectorWeek(defaultDate);
  const dateAvailability = await getBookingDateAvailability(space.id, weekDates);
  const price = formatMoney(space.pricing.amount, space.pricing.currency);

  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl">
        <div>
          <p className="text-sm font-semibold text-accent">Reservar Espacio</p>
          <div className="mt-2 flex items-end justify-between gap-3">
            <h1 className="min-w-0 text-4xl font-bold tracking-tight text-text">{space.name}</h1>
            <p className="shrink-0 text-right">
              <span className="block text-xs font-semibold text-text-muted">{space.pricing.label}</span>
              <span className="block text-3xl font-bold tabular-nums text-text">{price}</span>
            </p>
          </div>
        </div>

        {params.error ? (
          <Alert title="No pudimos crear la solicitud" tone="danger">
            {params.error}
          </Alert>
        ) : null}

        <Card>
          <form action={createBookingRequest} className="space-y-2 pb-28">
            <div className="space-y-3">
              <DateSelector days={dateAvailability} />
            </div>

            <FormField label="Opcional... ¿para que lo usarás?">
              <Textarea name="note" placeholder="Ej. Voy a recibir a un cliente importante." />
            </FormField>

            <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface px-4 py-3 shadow-[0_-4px_24px_rgba(36,31,26,0.08)] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <div className="mx-auto flex max-w-3xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="truncate text-sm font-bold text-text">
                  {profile.name} • {profile.email}
                </p>
                <SubmitButton className="min-h-14 w-full rounded-full px-5 sm:w-auto sm:min-w-48" pendingLabel="Creando..." size="lg">
                  Crear solicitud
                </SubmitButton>
              </div>
            </div>
          </form>
        </Card>
      </div>
    </SiteShell>
  );
}
