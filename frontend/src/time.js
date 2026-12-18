const IST = "Asia/Kolkata";

// Full day, date and time, e.g. "Tuesday, 15 Dec 2026 at 6:30 pm"
export const when = (iso) =>
  new Date(iso).toLocaleString("en-IN", {
    timeZone: IST, weekday: "long", day: "numeric", month: "short", year: "numeric",
    hour: "numeric", minute: "2-digit", hour12: true,
  });

// Day and date only, for follow-up dates, e.g. "Tuesday, 22 Dec 2026"
export const dayOf = (date) =>
  new Date(date + "T00:00:00+05:30").toLocaleDateString("en-IN", {
    timeZone: IST, weekday: "long", day: "numeric", month: "short", year: "numeric",
  });