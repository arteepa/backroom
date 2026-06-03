import { deleteBookingThatShouldNotCount } from "@/app/actions";
import { SubmitButton } from "@/components/ui/submit-button";
import { DateDisplay, PriceDisplay } from "@/components/ui/display";
import { Textarea } from "@/components/ui/form-field";
import type { Booking } from "@/lib/domain";

export function DeleteBookingRecordForm({
  booking,
  returnTo,
}: {
  booking: Booking;
  returnTo: "/admin" | "/admin/calendar";
}) {
  if (booking.status !== "Booked" || booking.paymentStatus !== "Unpaid") {
    return null;
  }

  return (
    <details className="rounded-xl border border-danger/30 bg-danger-subtle p-4">
      <summary className="cursor-pointer text-sm font-semibold text-danger">Eliminar registro</summary>
      <div className="mt-4 space-y-4">
        <div>
          <p className="font-semibold text-text">¿Eliminar esta reserva del historial?</p>
          <p className="mt-1 text-sm leading-5 text-text-muted">
            Usa esto solo si la reserva no ocurrió o ya sabes que no va a ocurrir. El registro dejará de aparecer en el
            historial normal y no contará como reserva ni pago.
          </p>
        </div>

        <div className="grid gap-3 rounded-lg border border-danger/20 bg-surface p-3 text-sm sm:grid-cols-2">
          <div>
            <p className="text-text-muted">Persona/contacto</p>
            <p className="mt-1 font-semibold text-text">{booking.requesterName}</p>
            {booking.requesterContact ? <p className="text-text-muted">{booking.requesterContact}</p> : null}
          </div>
          <DateDisplay date={booking.date} label="Fecha" />
          <PriceDisplay amount={booking.quotedAmount} currency={booking.quotedCurrency} label={booking.quotedOfferLabel} />
          <div>
            <p className="text-text-muted">Motivo</p>
            <p className="mt-1 font-semibold text-text">No ocurrió / no va a ocurrir</p>
          </div>
        </div>

        <form action={deleteBookingThatShouldNotCount} className="space-y-3">
          <input name="bookingId" type="hidden" value={booking.id} />
          <input name="returnTo" type="hidden" value={returnTo} />
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-text">Nota interna opcional</span>
            <Textarea
              name="deletionNote"
              placeholder="Ej. Se capturó por error, duplicado, o la persona avisó que no usará el espacio."
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <SubmitButton pendingLabel="Eliminando..." size="sm" variant="destructive">
              Eliminar registro
            </SubmitButton>
            <span className="inline-flex min-h-9 items-center px-3 text-sm font-semibold text-text-muted">
              Cierra esta sección para conservarlo.
            </span>
          </div>
        </form>
      </div>
    </details>
  );
}
