export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatMoney(amount: number, currency: "MXN" | "USD" | "BTC") {
  if (currency === "BTC") {
    return `${amount.toLocaleString("es-MX", {
      maximumFractionDigits: 8,
    })} BTC`;
  }

  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDisplayDate(date: string) {
  return new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Hermosillo",
  }).format(new Date(`${date}T12:00:00-07:00`));
}
