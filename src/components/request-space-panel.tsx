import { BookingStatusBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn, formatMoney } from "@/lib/utils";

type RequestSpacePricing = {
  amount: number;
  currency: "MXN" | "USD" | "BTC";
  label: string;
};

type RequestSpacePanelProps = {
  profile: { id: string } | null;
  pricing: RequestSpacePricing;
  requestDate: string;
  className?: string;
};

function formatFooterDate(date: string) {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "America/Hermosillo",
  }).format(new Date(`${date}T12:00:00-07:00`));
}

function getRequestSpaceDetails({
  profile,
  pricing,
  requestDate,
}: Omit<RequestSpacePanelProps, "className">) {
  const href = profile ? "/request" : "/login?next=/request";
  const buttonLabel = "Reservar";
  const mobileButtonLabel = "Reservar";
  const formattedDate = formatFooterDate(requestDate);
  const price = formatMoney(pricing.amount, pricing.currency);

  return {
    href,
    buttonLabel,
    mobileButtonLabel,
    formattedDate,
    price,
    description: profile
      ? "Tu nombre y contacto saldrán de tu perfil. Sólo eliges fecha y agregas una nota opcional."
      : "Entra con magic link para pedir una fecha. Sólo usuarios dados de alta por el admin pueden solicitar.",
  };
}

export function RequestSpaceCard({
  profile,
  pricing,
  requestDate,
  className,
}: RequestSpacePanelProps) {
  const { href, buttonLabel, formattedDate, price, description } = getRequestSpaceDetails({
    profile,
    pricing,
    requestDate,
  });

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Solicitar el espacio</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <div className="space-y-4">
        <div className="rounded-xl border border-border bg-surface-muted p-4">
          <p className="text-sm font-semibold text-text-muted">Datos de la solicitud</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-text-muted">Fecha</dt>
              <dd className="font-semibold text-text">{formattedDate}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-muted">Oferta</dt>
              <dd className="font-semibold text-text">{price}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-muted">Estado inicial</dt>
              <dd>
                <BookingStatusBadge status="Pending approval" />
              </dd>
            </div>
          </dl>
        </div>
        <ButtonLink className="w-full" href={href} size="lg">
          {buttonLabel}
        </ButtonLink>
        {profile ? (
          <ButtonLink className="w-full" href="/" variant="secondary">
            Ver mi dashboard
          </ButtonLink>
        ) : null}
      </div>
    </Card>
  );
}

export function RequestSpaceStickyFooter({
  profile,
  pricing,
  requestDate,
  className,
}: RequestSpacePanelProps) {
  const { href, buttonLabel, mobileButtonLabel, formattedDate, price } = getRequestSpaceDetails({
    profile,
    pricing,
    requestDate,
  });

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface px-4 py-3 shadow-[0_-4px_24px_rgba(36,31,26,0.08)]",
        "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <p className="truncate text-lg font-bold tabular-nums text-text underline decoration-border-strong underline-offset-2">
            {price}
          </p>
          <p className="truncate text-sm text-text-muted">1 día completo · {formattedDate}</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-text">
            <svg aria-hidden="true" className="size-3.5 shrink-0" fill="none" viewBox="0 0 16 16">
              <path
                d="M3.5 8.5 6.5 11.5 12.5 4.5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.75"
              />
            </svg>
            Sujeto a aprobación
          </span>
        </div>
        <ButtonLink
          className="shrink-0 rounded-full px-5"
          href={href}
          size="lg"
        >
          {mobileButtonLabel}
        </ButtonLink>
      </div>
    </div>
  );
}
