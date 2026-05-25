import { redirect } from "next/navigation";
import { acceptBookingRequest, rejectBookingRequest, signOut, updatePaymentStatus } from "@/app/actions";
import { BookingStatusBadge, PaymentStatusBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { DateDisplay, PriceDisplay, StatusSummary } from "@/components/ui/display";
import { Select } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { getActiveSpace, getBookings, getSessionContext } from "@/lib/data";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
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

  return (
    <SiteShell>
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
          <StatusSummary label="Bloqueos internos" value={0} />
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
                  <article className="rounded-xl border border-border bg-surface-muted p-4" key={booking.id}>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap gap-2">
                          <BookingStatusBadge status={booking.status} />
                          <PaymentStatusBadge status={booking.paymentStatus} />
                        </div>
                        <h2 className="mt-3 text-lg font-bold text-text">{booking.requesterName}</h2>
                        <p className="text-sm text-text-muted">{booking.requesterContact}</p>
                      </div>
                      <PriceDisplay amount={booking.quotedAmount} currency={booking.quotedCurrency} label={booking.quotedOfferLabel} />
                    </div>
                    <div className="mt-4">
                      <DateDisplay date={booking.date} label="Fecha solicitada" />
                    </div>
                    {booking.note ? <p className="mt-4 text-sm leading-6 text-text-muted">{booking.note}</p> : null}
                    <div className="mt-5 flex flex-wrap gap-2">
                      <ButtonLink href={`/booking/${booking.id}`} size="sm">
                        Abrir detalle
                      </ButtonLink>
                      <form action={acceptBookingRequest}>
                        <input name="bookingId" type="hidden" value={booking.id} />
                        <SubmitButton pendingLabel="Aceptando..." size="sm" variant="secondary">
                          Aceptar
                        </SubmitButton>
                      </form>
                      <form action={rejectBookingRequest}>
                        <input name="bookingId" type="hidden" value={booking.id} />
                        <SubmitButton pendingLabel="Rechazando..." size="sm" variant="destructive">
                          Rechazar
                        </SubmitButton>
                      </form>
                    </div>
                  </article>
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
          <CardHeader>
            <CardTitle>Historial</CardTitle>
            <CardDescription>Reservas aprobadas, no aprobadas y canceladas con pago separado.</CardDescription>
          </CardHeader>
          {historyBookings.length > 0 ? (
            <div className="space-y-3">
              {historyBookings.map((booking) => (
                <article className="grid gap-4 rounded-xl border border-border bg-surface-muted p-4 md:grid-cols-[1fr_auto]" key={booking.id}>
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <BookingStatusBadge status={booking.status} />
                      <PaymentStatusBadge status={booking.paymentStatus} />
                    </div>
                    <h2 className="mt-3 font-bold text-text">{booking.requesterName}</h2>
                    <DateDisplay date={booking.date} label="Fecha" />
                  </div>
                  <form action={updatePaymentStatus} className="flex items-end gap-2">
                    <input name="bookingId" type="hidden" value={booking.id} />
                    <Select defaultValue={booking.paymentStatus === "Paid" ? "paid" : "unpaid"} name="paymentStatus">
                      <option value="unpaid">Unpaid</option>
                      <option value="paid">Paid</option>
                    </Select>
                    <SubmitButton pendingLabel="Guardando..." size="sm" variant="secondary">
                      Guardar pago
                    </SubmitButton>
                  </form>
                </article>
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
