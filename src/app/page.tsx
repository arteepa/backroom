import { AvailabilityBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DateDisplay, PriceDisplay } from "@/components/ui/display";
import { SiteShell } from "@/components/site-shell";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getActiveSpace, getGuideSections, getSessionContext } from "@/lib/data";

const sampleAvailability = [
  { date: "2026-06-03", status: "Available" },
  { date: "2026-06-04", status: "Unavailable" },
  { date: "2026-06-05", status: "Available" },
] as const;

export default async function Home() {
  const [space, { profile }] = await Promise.all([getActiveSpace(), getSessionContext()]);
  const publicGuide = await getGuideSections(space.id);

  return (
    <SiteShell>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-accent">Tiny office / estudio de podcast</p>
            <h1 className="mt-3 text-4xl font-bold leading-10 tracking-tight text-text sm:text-5xl sm:leading-[3.35rem]">
              Reserva {space.name} sin vivir en mensajes.
            </h1>
            <p className="mt-5 text-lg leading-8 text-text-muted">{space.description}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <p className="text-sm font-semibold text-text-muted">Ubicación</p>
              <p className="mt-2 text-lg font-bold text-text">{space.publicLocation}</p>
              <p className="mt-1 text-sm text-text-muted">La dirección exacta se muestra después de aprobar la reserva.</p>
            </Card>
            <Card>
              <PriceDisplay
                amount={space.pricing.amount}
                currency={space.pricing.currency}
                label={space.pricing.label}
              />
            </Card>
            <Card>
              <p className="text-sm font-semibold text-text-muted">Granularidad</p>
              <p className="mt-2 text-lg font-bold text-text">Día completo</p>
              <p className="mt-1 text-sm text-text-muted">La primera versión no usa horarios por hora.</p>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Disponibilidad inicial</CardTitle>
              <CardDescription>
                Las solicitudes pendientes no bloquean el calendario para otras personas hasta que el admin aprueba una.
              </CardDescription>
            </CardHeader>
            <div className="grid gap-3 sm:grid-cols-3">
              {sampleAvailability.map((slot) => (
                <div className="rounded-xl border border-border bg-surface-muted p-4" key={slot.date}>
                  <DateDisplay date={slot.date} />
                  <div className="mt-4">
                    <AvailabilityBadge status={slot.status} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Solicitar el espacio</CardTitle>
              <CardDescription>
                {profile
                  ? "Tu nombre y contacto saldrán de tu perfil. Sólo eliges fecha y agregas una nota opcional."
                  : "Entra con magic link para pedir una fecha. Sólo usuarios dados de alta por el admin pueden solicitar."}
              </CardDescription>
            </CardHeader>
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-surface-muted p-4">
                <p className="text-sm font-semibold text-text-muted">Datos de la solicitud</p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-muted">Fecha</dt>
                    <dd className="font-semibold text-text">3 junio 2026</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-muted">Oferta</dt>
                    <dd className="font-semibold text-text">
                      {space.pricing.amount} {space.pricing.currency}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-muted">Estado inicial</dt>
                    <dd className="font-semibold text-text">Pending approval</dd>
                  </div>
                </dl>
              </div>
              <ButtonLink className="w-full" href={profile ? "/request" : "/login?next=/request"} size="lg">
                {profile ? "Pedir una fecha" : "Entrar para solicitar"}
              </ButtonLink>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Guía pública</CardTitle>
              <CardDescription>Resumen visible antes de aprobar una reserva.</CardDescription>
            </CardHeader>
            <div className="space-y-4">
              {publicGuide.map((section) => (
                <section key={section.id}>
                  <h3 className="font-semibold text-text">{section.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-text-muted">{section.content}</p>
                </section>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>¿Dudas?</CardTitle>
              <CardDescription>El MVP usa contacto directo por WhatsApp, sin inbox interno.</CardDescription>
            </CardHeader>
            <WhatsAppButton
              className="w-full"
              message={space.whatsapp.prefilledMessage}
              phone={space.whatsapp.phone}
            />
          </Card>
        </aside>
      </div>
    </SiteShell>
  );
}
