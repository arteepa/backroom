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

const dateInputPattern = /^(\d{4})-(\d{2})-(\d{2})$/;

export function getTodayDateInput(timeZone = "America/Hermosillo") {
  const parts = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "2-digit",
    timeZone,
    year: "numeric",
  }).formatToParts(new Date());

  const day = parts.find((part) => part.type === "day")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const year = parts.find((part) => part.type === "year")?.value ?? "";

  return `${year}-${month}-${day}`;
}

export function isDateInputValue(value: string) {
  const match = dateInputPattern.exec(value);

  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day
  );
}

function capitalizeWord(value: string) {
  return value.charAt(0).toLocaleUpperCase("es-MX") + value.slice(1);
}

export function formatDisplayDate(date: string, options?: { includeYear?: boolean }) {
  const includeYear = options?.includeYear ?? true;
  const parts = new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "America/Hermosillo",
    ...(includeYear ? { year: "numeric" } : {}),
  }).formatToParts(new Date(`${date}T12:00:00-07:00`));

  return parts
    .map((part) => (part.type === "weekday" || part.type === "month" ? capitalizeWord(part.value) : part.value))
    .join("");
}
