import { notFound, redirect } from "next/navigation";
import { BookingSourceBadge, BookingStatusBadge, PaymentStatusBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import { DateDisplay, PriceDisplay } from "@/components/ui/display";
import { SiteShell } from "@/components/site-shell";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getActiveSpace, getBookingById, getGuideSections, getSessionContext } from "@/lib/data";
import { getSpacePath } from "@/lib/routes";

export default async function BookingStatusPage({ params }: { params: Promise<{ id: string }> }) {
  const [{ id }, { profile }] = await Promise.all([params, getSessionContext()]);

  if (!profile) {
    redirect(`/login?next=/booking/${id}`);
  }

  const [space, booking] = await Promise.all([getActiveSpace(), getBookingById(id)]);

  if (!booking) {
    notFound();
  }

  const spacePath = getSpacePath(space);

  if (booking.deletedAt) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-4xl space-y-6">
          <div>
            <p className="text-sm font-semibold text-accent">Estado de reserva</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">{space.name}</h1>
          </div>

          <Alert title="Registro no disponible" tone="warning">
            Este registro de reserva ya no está disponible. Contacta al anfitrión si necesitas ayuda.
          </Alert>

          <Card>
            <DateDisplay date={booking.date} label="Fecha del registro" />
          </Card>

          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={spacePath} variant="secondary">
              Volver al espacio
            </ButtonLink>
            <WhatsAppButton
              label={`Contactar a ${space.whatsapp.contactLabel}`}
              message={`Hola, tengo una duda sobre mi reserva en ${space.name}.`}
              phone={space.whatsapp.phone}
            />
          </div>
        </div>
      </SiteShell>
    );
  }

  const approvedGuide = booking.status === "Booked" ? await getGuideSections(space.id, true) : [];

  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <p className="text-sm font-semibold text-accent">Estado de reserva</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">{space.name}</h1>
          <p className="mt-3 text-text-muted">
            Aquí puedes revisar si tu solicitud está pendiente, aprobada, no aprobada o cancelada. El pago se muestra separado.
          </p>
        </div>

        <Card>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {profile.role === "admin" ? <BookingSourceBadge source={booking.source} /> : null}
                <BookingStatusBadge status={booking.status} />
                <PaymentStatusBadge status={booking.paymentStatus} />
              </div>
              <DateDisplay date={booking.date} label="Reserva aprobada para" />
            </div>
            <PriceDisplay amount={booking.quotedAmount} currency={booking.quotedCurrency} label={booking.quotedOfferLabel} />
          </div>
        </Card>

        {booking.status === "Booked" ? (
          <Alert title="Dirección disponible después de aprobación" tone="success">
            <p>{space.privateAddress}</p>
          </Alert>
        ) : (
          <Alert title="Pendiente de aprobación" tone="warning">
            La dirección exacta y la guía operativa se muestran cuando el admin aprueba la reserva.
          </Alert>
        )}

        {approvedGuide.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Guía para usar el espacio</CardTitle>
              <CardDescription>Contenido operativo que no aparece en la página pública antes de aprobar la reserva.</CardDescription>
            </CardHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              {approvedGuide.map((section) => (
                <section className="rounded-xl border border-border bg-surface-muted p-4" key={section.id}>
                  <h2 className="font-bold text-text">{section.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-text-muted">{section.content}</p>
                </section>
              ))}
            </div>
          </Card>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={spacePath} variant="secondary">
            Volver al espacio
          </ButtonLink>
          <WhatsAppButton
            label={`Contactar a ${space.whatsapp.contactLabel}`}
            message={`Hola, tengo una duda sobre mi reserva en ${space.name}.`}
            phone={space.whatsapp.phone}
          />
        </div>
      </div>
    </SiteShell>
  );
}
