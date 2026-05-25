import { formatDisplayDate, formatMoney } from "@/lib/utils";

export function PriceDisplay({
  amount,
  currency,
  label,
}: {
  amount: number;
  currency: "MXN" | "USD" | "BTC";
  label: string;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-text">{formatMoney(amount, currency)}</p>
    </div>
  );
}

export function DateDisplay({ date, label = "Fecha" }: { date: string; label?: string }) {
  return (
    <div>
      <p className="text-sm font-semibold text-text-muted">{label}</p>
      <p className="mt-1 text-lg font-bold capitalize tabular-nums text-text">{formatDisplayDate(date)}</p>
    </div>
  );
}

export function StatusSummary({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface-muted p-4">
      <p className="text-sm font-semibold text-text-muted">{label}</p>
      <p className="mt-2 text-2xl font-bold tabular-nums text-text">{value}</p>
    </div>
  );
}
