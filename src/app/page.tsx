import { redirect } from "next/navigation";
import { BookingListItem } from "@/components/booking-list-item";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { SiteShell } from "@/components/site-shell";
import { getActiveSpace, getRenterBookings, getSessionContext } from "@/lib/data";
import type { Booking } from "@/lib/domain";
import { getSpacePath } from "@/lib/routes";
import { formatMoney } from "@/lib/utils";

export const dynamic = "force-dynamic";

const currencies: Array<Booking["quotedCurrency"]> = ["MXN", "USD", "BTC"];

function sortSoonestFirst(a: Booking, b: Booking) {
  return a.date.localeCompare(b.date);
}

function sortRentalsMixed(a: Booking, b: Booking) {
  const aUnpaid = a.status === "Booked" && a.paymentStatus === "Unpaid";
  const bUnpaid = b.status === "Booked" && b.paymentStatus === "Unpaid";

  if (aUnpaid !== bUnpaid) {
    return aUnpaid ? -1 : 1;
  }

  if (aUnpaid) {
    return a.date.localeCompare(b.date);
  }

  return b.date.localeCompare(a.date);
}

function formatPendingPaymentTotal(bookings: Booking[]) {
  const totals: Record<Booking["quotedCurrency"], number> = {
    BTC: 0,
    MXN: 0,
    USD: 0,
  };

  bookings.forEach((booking) => {
    totals[booking.quotedCurrency] += booking.quotedAmount;
  });

  const formattedTotals = currencies
    .filter((currency) => totals[currency] > 0)
    .map((currency) => formatMoney(totals[currency], currency));

  return formattedTotals.length > 0 ? formattedTotals.join(" + ") : "Sin pago pendiente";
}

export default async function HomePage() {
  const [{ profile }, space] = await Promise.all([getSessionContext(), getActiveSpace()]);

  if (!profile) {
    redirect("/login?next=/");
  }

  const bookings = await getRenterBookings(profile.id);
  const pendingApprovalBookings = bookings.filter((booking) => booking.status === "Pending approval").sort(sortSoonestFirst);
  const unpaidBookedBookings = bookings.filter(
    (booking) => booking.status === "Booked" && booking.paymentStatus === "Unpaid",
  );
  const rentalBookings = bookings
    .filter((booking) => booking.status !== "Pending approval" && booking.status !== "Not approved")
    .sort(sortRentalsMixed);
  const pendingPaymentTotal = formatPendingPaymentTotal(unpaidBookedBookings);
  const spacePath = getSpacePath(space);

  return (
    <SiteShell>
      <div className="pb-28">
        <div>
          <p className="text-sm font-semibold text-accent">Mi dashboard</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">{space.name}</h1>
        </div>

        {pendingApprovalBookings.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Solicitudes pendientes</CardTitle>
              <CardDescription>Estas fechas para {space.name} todavía necesitan aprobación del anfitrión.</CardDescription>
            </CardHeader>
            <div className="space-y-3">
              {pendingApprovalBookings.map((booking) => (
                <BookingListItem booking={booking} key={booking.id} showPaymentStatus={false} />
              ))}
            </div>
          </Card>
        ) : null}

        <Card>
          <CardHeader className="flex flex-row items-end justify-between gap-4 space-y-0">
            <CardTitle>Historial de rentas</CardTitle>
            <div className="text-right">
              <p className="text-xs font-medium text-muted">Pendiente de Pago</p>
              <p className="text-lg font-bold tabular-nums text-text">{pendingPaymentTotal}</p>
            </div>
          </CardHeader>
          {rentalBookings.length > 0 ? (
            <div className="overflow-hidden rounded-2xl border border-border bg-surface [&>article]:rounded-none [&>article]:border-x-0 [&>article]:border-t-0 [&>article]:border-border [&>article:last-child]:border-b-0">
              {rentalBookings.map((booking) => (
                <BookingListItem
                  booking={booking}
                  className="flex flex-col justify-center"
                  key={booking.id}
                  paymentStatusPlacement="price"
                  showBookedStatus={false}
                  showPaidStatus={false}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              description="Tus reservas aprobadas o canceladas aparecerán aquí después de que haya movimiento."
              title="Todavía no hay historial"
            />
          )}
        </Card>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface px-4 py-3 shadow-[0_-4px_24px_rgba(36,31,26,0.08)] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-6xl gap-2">
          <ButtonLink className="min-h-14 flex-1 rounded-full px-5" href={spacePath} size="lg" variant="secondary">
            Info del Espacio
          </ButtonLink>
          <ButtonLink className="min-h-14 flex-1 rounded-full px-5" href="/request" size="lg">
            Reservar Día
          </ButtonLink>
        </div>
      </div>
    </SiteShell>
  );
}
