// Dates are stored as plain YYYY-MM-DD strings so there are no time-zone surprises.
// "Today" is evaluated at build time in the HOA's time zone (America/New_York).

export function todayISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = {}): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
    ...opts,
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function isActive(expires: string | undefined, today = todayISO()): boolean {
  return !expires || expires >= today;
}
