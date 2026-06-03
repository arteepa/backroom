import { redirect } from "next/navigation";
import { acceptBookingRequest, rejectBookingRequest, signOut, updatePaymentStatus } from "@/app/actions";
import { BookingListItem } from "@/components/booking-list-item";
import { Button, ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteBookingRecordForm } from "@/components/delete-booking-record-form";
import { EmptyState } from "@/components/ui/empty-state";
import { PriceDisplay, StatusSummary } from "@/components/ui/display";
import { Select } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { getActiveSpace, getBookings, getSessionContext } from "@/lib/data";
import type { Booking } from "@/lib/domain";

type HistorySort = "date_desc" | "date_asc" | "renter_asc";

const historySortLabels: Record<HistorySort, string> = {
  date_asc: "Fecha: más antigua primero",
  date_desc: "Fecha: más reciente primero",
  renter_asc: "Renter: A-Z",
};

function getHistorySort(value?: string): HistorySort {
  if (value === "date_asc" || value === "renter_asc") {
    return value;
  }

  return "date_desc";
}

function compareRenterName(a: Booking, b: Booking) {
  const nameComparison = a.requesterName.localeCompare(b.requesterName, "es", { sensitivity: "base" });

  if (nameComparison !== 0) {
    return nameComparison;
  }

  return b.date.localeCompare(a.date);
}

function sortHistoryBookings(bookings: Booking[], sort: HistorySort) {
  return [...bookings].sort((a, b) => {
    if (sort === "date_asc") {
      return a.date.localeCompare(b.date);
    }

    if (sort === "renter_asc") {
      return compareRenterName(a, b);
    }

    return b.date.localeCompare(a.date);
  });
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; historySort?: string }>;
}) {
  const [{ profile }, space, bookings, params] = await Promise.all([
    getSessionContext(),
    getActiveSpace(),
    getBookings(),
    searchParams,
  ]);

  if (!profile) {
    redirect("/login?next=/admin");
  }

  if (profile.role !== "admin") {
    redirect("/");
  }

  const pendingBookings = bookings.filter((booking) => booking.status === "Pending approval");
  const bookedBookings = bookings.filter((booking) => booking.status === "Booked");
  const historyBookings = bookings.filter((booking) => booking.status !== "Pending approval");
  const manualBookings = bookings.filter((booking) => booking.source === "internal_manual");
  const historySort = getHistorySort(params.historySort);
  const sortedHistoryBookings = sortHistoryBookings(historyBookings, historySort);

  return (
    <SiteShell hideAdminButton>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-accent">Admin</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Operar {space.name}</h1>
            <p className="mt-3 max-w-2xl text-text-muted">
              Primer tablero para revisar solicitudes, distinguir estados de reserva y pago, y mantener editable la oferta activa.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/admin/users" variant="secondary">
              Usuarios
            </ButtonLink>
            <ButtonLink href="/admin/calendar" variant="secondary">
              Calendario
            </ButtonLink>
            <ButtonLink href="/admin/guide" variant="secondary">
              Guía
            </ButtonLink>
            <ButtonLink href="/admin/settings" variant="secondary">
              Settings
            </ButtonLink>
            <form action={signOut}>
              <SubmitButton pendingLabel="Saliendo..." variant="ghost">
                Salir
              </SubmitButton>
            </form>
          </div>
        </div>

        {params.error ? (
          <Card className="border-danger bg-danger-subtle">
            <p className="font-semibold text-danger">Error</p>
            <p className="mt-1 text-sm text-text-muted">{params.error}</p>
          </Card>
        ) : null}

        <section className="grid gap-4 sm:grid-cols-3">
          <StatusSummary label="Pendientes" value={pendingBookings.length} />
          <StatusSummary label="Reservadas" value={bookedBookings.length} />
          <StatusSummary label="Manuales" value={manualBookings.length} />
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <CardHeader>
              <CardTitle>Solicitudes pendientes</CardTitle>
              <CardDescription>
                Aceptar una solicitud deberá revisar conflictos y marcar solicitudes competidoras como Not approved.
              </CardDescription>
            </CardHeader>
            {pendingBookings.length > 0 ? (
              <div className="space-y-4">
                {pendingBookings.map((booking) => (
                  <BookingListItem
                    actions={
                      <>
                        <form action={rejectBookingRequest}>
                          <input name="bookingId" type="hidden" value={booking.id} />
                          <SubmitButton
                            className="min-h-8 rounded-full px-3 text-xs"
                            pendingLabel="Rechazando..."
                            size="sm"
                            variant="secondary"
                          >
                            Rechazar
                          </SubmitButton>
                        </form>
                        <form action={acceptBookingRequest}>
                          <input name="bookingId" type="hidden" value={booking.id} />
                          <SubmitButton className="min-h-8 rounded-full px-3 text-xs" pendingLabel="Aceptando..." size="sm">
                            Aceptar
                          </SubmitButton>
                        </form>
                      </>
                    }
                    booking={booking}
                    key={booking.id}
                    showRequester
                    showSource
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                description="Las nuevas solicitudes de reserva aparecerán aquí para aprobar o rechazar."
                title="No hay solicitudes pendientes"
              />
            )}
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Configuración del espacio</CardTitle>
              <CardDescription>La oferta activa vive en settings para poder cambiar precio, moneda y etiqueta.</CardDescription>
            </CardHeader>
            <div className="space-y-5">
              <PriceDisplay
                amount={space.pricing.amount}
                currency={space.pricing.currency}
                label={space.pricing.label}
              />
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt className="text-text-muted">Tipo</dt>
                  <dd className="font-semibold text-text">Día completo</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt className="text-text-muted">Zona horaria</dt>
                  <dd className="font-semibold text-text">{space.timezone}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt className="text-text-muted">WhatsApp</dt>
                  <dd className="font-semibold text-text">{space.whatsapp.contactLabel}</dd>
                </div>
              </dl>
              <ButtonLink className="w-full" href="/admin/settings" variant="secondary">
                Editar settings
              </ButtonLink>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader className="gap-4 sm:flex sm:items-end sm:justify-between sm:space-y-0">
            <div className="space-y-1">
              <CardTitle>Historial</CardTitle>
              <CardDescription>Reservas aprobadas, no aprobadas y canceladas con pago separado.</CardDescription>
            </div>
            <form action="/admin" className="flex flex-col gap-2 sm:min-w-72 sm:flex-row sm:items-end" method="get">
              <label className="block flex-1 space-y-2">
                <span className="text-sm font-semibold text-text">Ordenar por</span>
                <Select defaultValue={historySort} name="historySort">
                  {Object.entries(historySortLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
              </label>
              <Button className="sm:mb-px" size="sm" type="submit" variant="secondary">
                Ordenar
              </Button>
            </form>
          </CardHeader>
          {historyBookings.length > 0 ? (
            <div className="space-y-3">
              {sortedHistoryBookings.map((booking) => (
                <BookingListItem
                  actions={
                    <form action={updatePaymentStatus} className="flex items-center gap-1.5">
                      <input name="bookingId" type="hidden" value={booking.id} />
                      <Select
                        className="min-h-8 w-auto rounded-full px-2 text-sm shadow-none"
                        defaultValue={booking.paymentStatus === "Paid" ? "paid" : "unpaid"}
                        name="paymentStatus"
                      >
                        <option value="unpaid">Unpaid</option>
                        <option value="paid">Paid</option>
                      </Select>
                      <SubmitButton
                        className="min-h-8 rounded-full px-3 text-xs"
                        pendingLabel="Guardando..."
                        size="sm"
                        variant="secondary"
                      >
                        Guardar
                      </SubmitButton>
                    </form>
                  }
                  booking={booking}
                  footer={
                    booking.status === "Booked" && booking.paymentStatus === "Unpaid" ? (
                      <DeleteBookingRecordForm booking={booking} returnTo="/admin" />
                    ) : null
                  }
                  key={booking.id}
                  showRequester
                  showSource
                />
              ))}
            </div>
          ) : (
            <EmptyState description="Approved, canceled, and not approved requests will appear here." title="No hay historial todavía" />
          )}
        </Card>
      </div>
    </SiteShell>
  );
}
