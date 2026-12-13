// Holiday closure shown on the website and in the contact-form auto-reply.
// Dates are Toronto dates (YYYY-MM-DD), inclusive. The banner appears from
// `announceFrom` and disappears by itself after `end`, so nothing needs to be
// switched off afterwards. For next year, just change the dates.
export const HOLIDAY = {
  announceFrom: "2026-12-01",
  start: "2026-12-18",
  end: "2027-01-04",
  label: "Dec 18 – Jan 4",
};

export function torontoToday(d = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** "upcoming" before the closure, "closed" during it, null otherwise. */
export function holidayState(today = torontoToday()): "upcoming" | "closed" | null {
  if (today < HOLIDAY.announceFrom || today > HOLIDAY.end) return null;
  return today < HOLIDAY.start ? "upcoming" : "closed";
}
