import { cn } from "@/lib/utils";

export type DateSelectorDay = {
  date: string;
  isAvailable: boolean;
};

const weekdayFormatter = new Intl.DateTimeFormat("es-MX", {
  timeZone: "UTC",
  weekday: "short",
});

const dayFormatter = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  timeZone: "UTC",
});

function parseDateInput(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function toDateInput(date: Date) {
  return date.toISOString().slice(0, 10);
}

function formatDate(date: string, formatter: Intl.DateTimeFormat) {
  return formatter.format(parseDateInput(date)).replace(".", "");
}

export function getDateSelectorWeek(startDate: string) {
  const start = parseDateInput(startDate);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    return toDateInput(date);
  });
}

export function DateSelector({
  days,
  name = "bookingDate",
}: {
  days: DateSelectorDay[];
  name?: string;
}) {
  const hasAvailableDays = days.some((day) => day.isAvailable);

  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="text-sm font-semibold text-text">Fecha</legend>

      <div className="grid min-w-0 grid-cols-7 gap-1">
        {days.map((day) => (
          <label
            className={cn(
              "relative grid min-w-0 cursor-pointer text-center",
              !day.isAvailable && "cursor-not-allowed",
            )}
            key={day.date}
          >
            <input
              className="peer sr-only"
              disabled={!day.isAvailable}
              name={name}
              required={hasAvailableDays}
              type="radio"
              value={day.date}
            />
            <span
              className={cn(
                "grid min-h-20 min-w-0 place-content-center rounded-xl border border-border bg-white px-1 py-3 text-text transition peer-checked:border-text peer-checked:bg-text peer-checked:text-on-primary peer-checked:[&_span]:text-on-primary/70 peer-focus-visible:ring-2 peer-focus-visible:ring-focus/20",
                day.isAvailable ? "hover:border-text" : "bg-surface-muted text-text-subtle opacity-50",
              )}
            >
              <strong className={cn("truncate text-2xl leading-none", !day.isAvailable && "line-through")}>
                {formatDate(day.date, dayFormatter)}
              </strong>
              <span className="mt-2 truncate text-sm capitalize leading-none text-text-muted">
                {formatDate(day.date, weekdayFormatter)}
              </span>
            </span>
          </label>
        ))}
      </div>

      {!hasAvailableDays ? <p className="text-sm text-text-muted">No hay días disponibles esta semana.</p> : null}
    </fieldset>
  );
}
