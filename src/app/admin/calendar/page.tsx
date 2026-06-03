import { redirect } from "next/navigation";
import { createManualBooking } from "@/app/actions";
import { BookingListItem } from "@/components/booking-list-item";
import { ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteBookingRecordForm } from "@/components/delete-booking-record-form";
import { FormField, Input, Select, Textarea, Checkbox } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { getActiveSpace, getBookings, getProfiles, getSessionContext } from "@/lib/data";
import { getTodayDateInput } from "@/lib/utils";

export default async function AdminCalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ profile }, bookings, profiles, space, params] = await Promise.all([
    getSessionContext(),
    getBookings(),
    getProfiles(),
    getActiveSpace(),
    searchParams,
  ]);

  if (!profile) {
    redirect("/login?next=/admin/calendar");
  }

  if (profile.role !== "admin") {
    redirect("/");
  }

  const defaultDate = getTodayDateInput(space.timezone);
  const renterProfiles = profiles.filter((userProfile) => userProfile.role === "renter");

  return (
    <SiteShell hideAdminButton>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-semibold text-accent">Admin</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Calendario</h1>
            <p className="mt-3 text-text-muted">Agrega reservas manuales o bloqueos internos de día completo.</p>
          </div>

          {params.error ? (
            <Card className="border-danger bg-danger-subtle">
              <p className="font-semibold text-danger">No pudimos guardar</p>
              <p className="mt-1 text-sm text-text-muted">{params.error}</p>
            </Card>
          ) : null}

          <Card>
            <CardHeader>
              <CardTitle>Agregar manualmente</CardTitle>
              <CardDescription>Un bloqueo interno también ocupa la fecha para evitar doble reserva.</CardDescription>
            </CardHeader>
            <form action={createManualBooking} className="space-y-4">
              <FormField label="Fecha">
                <Input defaultValue={defaultDate} name="bookingDate" required type="date" />
              </FormField>
              <FormField
                helper="Opcional. Si eliges un usuario, la reserva seguirá marcada como Manual, pero quedará vinculada a su perfil."
                label="Vincular usuario existente"
              >
                <Select defaultValue="" name="requesterUserId">
                  <option value="">Sin usuario vinculado</option>
                  {renterProfiles.map((renterProfile) => (
                    <option key={renterProfile.id} value={renterProfile.id}>
                      {renterProfile.name} · {renterProfile.email}
                    </option>
                  ))}
                </Select>
              </FormField>
              <FormField label="Nombre / título">
                <Input name="requesterName" placeholder="Nombre de renter o bloqueo interno" />
              </FormField>
              <FormField label="Contacto">
                <Input name="requesterContact" placeholder="WhatsApp, email u otro contacto" />
              </FormField>
              <FormField label="Estado de pago">
                <Select defaultValue="unpaid" name="paymentStatus">
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                </Select>
              </FormField>
              <label className="flex items-start gap-3 rounded-xl border border-border bg-surface-muted p-4 text-sm text-text-muted">
                <Checkbox name="isBlock" />
                <span>
                  <span className="block font-semibold text-text">Es bloqueo interno</span>
                  Usa esto para apartar una fecha que no viene de una solicitud de renter.
                </span>
              </label>
              <FormField label="Notas internas">
                <Textarea name="internalNotes" />
              </FormField>
              <SubmitButton className="w-full" pendingLabel="Guardando...">
                Guardar fecha
              </SubmitButton>
            </form>
          </Card>
        </section>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle>Fechas registradas</CardTitle>
                <CardDescription>Solicitudes, reservas y bloqueos en el sistema.</CardDescription>
              </div>
              <ButtonLink href="/admin" size="sm" variant="secondary">
                Volver
              </ButtonLink>
            </div>
          </CardHeader>
          <div className="space-y-3">
            {bookings.map((booking) => (
              <BookingListItem
                booking={booking}
                footer={
                  booking.status === "Booked" && booking.paymentStatus === "Unpaid" ? (
                    <DeleteBookingRecordForm booking={booking} returnTo="/admin/calendar" />
                  ) : null
                }
                key={booking.id}
                requesterMeta={booking.requesterUserId ? "Usuario vinculado" : null}
                showDetailLink={false}
                showPrice={false}
                showRequester
                showSource
              />
            ))}
          </div>
        </Card>
      </div>
    </SiteShell>
  );
}
